import React, { useState, useEffect } from 'react';
import { Patient, Appointment, MedicalRecord, SonarFinding } from './types';
import {
  initialPatients,
  initialAppointments,
  initialMedicalRecords,
  initialSonarFindings
} from './data/initialData';

// Component imports
import PatientsModule from './components/PatientsModule';
import AppointmentsModule from './components/AppointmentsModule';
import MedicalRecordsModule from './components/MedicalRecordsModule';
import SonarCloudLabModule from './components/SonarCloudLabModule';
import SonarCloudGuideModule from './components/SonarCloudGuideModule';

// Lucid Icons
import {
  Activity,
  Users,
  Calendar,
  FileText,
  Layers,
  BookOpen,
  Briefcase,
  Heart,
  Database,
  Building,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Code2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'patients' | 'appointments' | 'records' | 'sonarLab' | 'sonarGuide'>('dashboard');
  const [selectedPatientId, setSelectedPatientId] = useState<string | undefined>(undefined);

  // States with Local Storage Persistence
  const [patients, setPatients] = useState<Patient[]>(() => {
    const saved = localStorage.getItem('hms_patients');
    return saved ? JSON.parse(saved) : initialPatients;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('hms_appointments');
    return saved ? JSON.parse(saved) : initialAppointments;
  });

  const [records, setRecords] = useState<MedicalRecord[]>(() => {
    const saved = localStorage.getItem('hms_medical_records');
    return saved ? JSON.parse(saved) : initialMedicalRecords;
  });

  const [sonarFindings, setSonarFindings] = useState<SonarFinding[]>(() => {
    const saved = localStorage.getItem('hms_sonar_findings');
    return saved ? JSON.parse(saved) : initialSonarFindings;
  });

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('hms_patients', JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem('hms_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('hms_medical_records', JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    localStorage.setItem('hms_sonar_findings', JSON.stringify(sonarFindings));
  }, [sonarFindings]);

  // CLINICAL HANDLERS
  const handleAddPatient = (pat: Patient) => {
    setPatients(prev => [pat, ...prev]);
  };

  const handleUpdatePatient = (updated: Patient) => {
    setPatients(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const handleDeletePatient = (id: string) => {
    setPatients(prev => prev.filter(p => p.id !== id));
    // Cascade deletions for integrity
    setAppointments(prev => prev.filter(a => a.patientId !== id));
    setRecords(prev => prev.filter(r => r.patientId !== id));
    if (selectedPatientId === id) {
      setSelectedPatientId(undefined);
    }
  };

  const handleAddAppointment = (appt: Appointment) => {
    setAppointments(prev => [appt, ...prev]);
  };

  const handleUpdateAppointmentStatus = (id: string, status: 'Programada' | 'Completada' | 'Cancelada') => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
  };

  const handleAddRecord = (rec: MedicalRecord) => {
    setRecords(prev => [rec, ...prev]);
  };

  // SONAR HANDLERS
  const handleRefactorFinding = (id: string) => {
    setSonarFindings(prev => prev.map(f => f.id === id ? { ...f, refactored: true } : f));
  };

  const handleResetFindings = () => {
    setSonarFindings(initialSonarFindings.map(f => ({ ...f, refactored: false })));
  };

  // Deep linking to records via patient card
  const handleExplorePatientExpedient = (patientId: string) => {
    setSelectedPatientId(patientId);
    setActiveTab('records');
  };

  // Computed totals for dashboard
  const totalActivePatients = patients.length;
  const pendingAppointments = appointments.filter(a => a.status === 'Programada').length;
  const completedAppointments = appointments.filter(a => a.status === 'Completada').length;
  const totalAllergiesCount = records.filter(r => r.allergies && r.allergies.toLowerCase() !== 'ninguna conocida.' && r.allergies.trim() !== '').length;

  const totalBugs = sonarFindings.filter(f => f.type === 'Bug' && !f.refactored).length;
  const totalVulnerabilities = sonarFindings.filter(f => f.type === 'Vulnerability' && !f.refactored).length;
  const totalCodeSmells = sonarFindings.filter(f => f.type === 'Code Smell' && !f.refactored).length;

  const solvedFindings = sonarFindings.filter(f => f.refactored).length;
  const sonarQualityGatePassed = solvedFindings === sonarFindings.length;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col antialiased">
      {/* Upper Navigation & Branding Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16.5">
            {/* Logo Group */}
            <div className="flex items-center gap-3">
              <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-sm flex items-center justify-center">
                <Heart className="w-6 h-6 fill-white" />
              </div>
              <div>
                <h1 className="text-lg font-black text-gray-900 tracking-tight leading-tight flex items-center gap-2">
                  <span>Hospital Universitario</span>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                    Central
                  </span>
                </h1>
                <p className="text-[11px] text-gray-400 font-medium">Plataforma EHR de Gestión Clínica & Ingeniería de Calidad</p>
              </div>
            </div>

            {/* Quick Context Stats */}
            <div className="hidden md:flex items-center gap-6 font-mono text-xs">
              <div className="text-right">
                <span className="block text-gray-400 text-[9px] font-bold uppercase tracking-wider">HOSPITAL STATUS</span>
                <span className="font-semibold text-emerald-600 flex items-center justify-end gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  Conectado Local
                </span>
              </div>
              <div className="h-8 w-px bg-gray-200"></div>
              <div className="text-right">
                <span className="block text-gray-400 text-[9px] font-bold uppercase tracking-wider">CALIDAD (SONAR)</span>
                {sonarQualityGatePassed ? (
                  <span className="font-bold text-emerald-700">✓ PASSED</span>
                ) : (
                  <span className="font-bold text-red-600 animate-pulse">✕ FAILED ({3 - solvedFindings} Pendientes)</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tab Selection Navbar */}
        <div className="bg-slate-900 text-slate-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center -mb-px">
              {/* PRIMARY CLINICAL TRADES */}
              <div className="flex py-1.5 gap-1 mr-8 border-r border-slate-800 pr-8">
                <button
                  onClick={() => { setActiveTab('dashboard'); setSelectedPatientId(undefined); }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'dashboard'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Activity className="w-4 h-4" />
                  <span>Inicio / Cuadro</span>
                </button>

                <button
                  onClick={() => { setActiveTab('patients'); setSelectedPatientId(undefined); }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'patients'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Pacientes (CRUD)</span>
                </button>

                <button
                  onClick={() => { setActiveTab('appointments'); setSelectedPatientId(undefined); }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'appointments'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Citas Médicas (CRUD)</span>
                </button>

                <button
                  onClick={() => { setActiveTab('records'); }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'records'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Expedientes</span>
                </button>
              </div>

              {/* SOFTWARE QUALITY SUITE */}
              <div className="flex py-1.5 gap-1">
                <button
                  onClick={() => { setActiveTab('sonarLab'); setSelectedPatientId(undefined); }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                    activeTab === 'sonarLab'
                      ? 'bg-indigo-650 text-white shadow-sm'
                      : 'text-indigo-300 hover:text-white hover:bg-indigo-950/40'
                  }`}
                >
                  <Layers className="w-4 h-4 text-indigo-400" />
                  <span>Laboratorio SonarCloud (-{solvedFindings * 33}%)</span>
                </button>

                <button
                  onClick={() => { setActiveTab('sonarGuide'); setSelectedPatientId(undefined); }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === 'sonarGuide'
                      ? 'bg-indigo-650 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Guía y Entrega PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container Wrapper */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dash"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Welcome Bannering */}
              <div className="bg-gradient-to-r from-teal-900 via-emerald-950 to-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-2">
                  <span className="bg-emerald-500/20 text-emerald-350 border border-emerald-500/30 text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider inline-block">
                    Bienvenido Estudiante - Proyecto Final
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
                    Proyecto de Mantenimiento y Calidad de Software
                  </h2>
                  <p className="text-emerald-100/70 text-sm max-w-xl">
                    Este prototipo combina un <b>Sistema de Gestión Hospitalaria (CRUD)</b> de grado profesional con un terminal interactivo de refactorización conectable con SonarCloud.
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setActiveTab('sonarLab')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-4 py-3 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <Layers className="w-4 h-4" />
                    <span>Ir al Lab SonarCloud</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('patients')}
                    className="bg-white/10 hover:bg-white/15 text-white font-semibold text-xs px-4 py-3 rounded-lg border border-white/10 transition-colors flex items-center gap-1.5"
                  >
                    <span>Explorar Pacientes</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* KPI Analytics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Total Patients */}
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-xs flex items-center gap-4 hover:shadow-sm transition-shadow">
                  <div className="bg-emerald-50 p-3 rounded-lg text-emerald-600 shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block">Pacientes Activos</span>
                    <span className="text-2xl font-black text-gray-950">{totalActivePatients}</span>
                    <span className="text-[10px] text-gray-400 block mt-0.5">En base de datos integrada</span>
                  </div>
                </div>

                {/* Scheduled appointments */}
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-xs flex items-center gap-4 hover:shadow-sm transition-shadow">
                  <div className="bg-indigo-50 p-3 rounded-lg text-indigo-600 shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block">Citas Programadas</span>
                    <span className="text-2xl font-black text-gray-950">{pendingAppointments}</span>
                    <span className="text-[10px] text-gray-400 block mt-0.5">Pendientes de atención</span>
                  </div>
                </div>

                {/* Completed appts */}
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-xs flex items-center gap-4 hover:shadow-sm transition-shadow">
                  <div className="bg-emerald-50 p-3 rounded-lg text-emerald-600 shrink-0">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block">Atenciones Completadas</span>
                    <span className="text-2xl font-black text-gray-950">{completedAppointments}</span>
                    <span className="text-[10px] text-emerald-650 font-bold block mt-0.5">Efectividad clínica 100%</span>
                  </div>
                </div>

                {/* Risk and Allergies alerts */}
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-xs flex items-center gap-4 hover:shadow-sm transition-shadow">
                  <div className="bg-red-50 p-3 rounded-lg text-red-600 shrink-0">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block">Alertas de Alergia</span>
                    <span className="text-2xl font-black text-red-650">{totalAllergiesCount}</span>
                    <span className="text-[10px] text-red-600/80 font-semibold block mt-0.5">Factores críticos reportados</span>
                  </div>
                </div>
              </div>

              {/* Core Presentation Outline Bento layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Sonar Cloud Quality Status summary */}
                <div className="lg:col-span-4 bg-white rounded-xl border border-gray-200 p-6 shadow-xs flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-2.5 border-b border-gray-100">
                      <span className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Métricas de Ingeniería</span>
                      <Code2 className="w-5 h-5 text-indigo-500" />
                    </div>

                    <div className="space-y-4">
                      <div>
                        <span className="text-xs text-gray-400 block">Quality Gate de SonarQube:</span>
                        {sonarQualityGatePassed ? (
                          <div className="mt-1 flex items-center gap-1.5 bg-emerald-50 text-emerald-800 p-3 rounded-lg border border-emerald-250 font-black text-sm">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                            ✓ PASSED (APROBADO)
                          </div>
                        ) : (
                          <div className="mt-1 flex items-center gap-1.5 bg-rose-50 text-rose-800 p-3 rounded-lg border border-rose-250 font-black text-sm animate-pulse">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                            ✕ FAILED (2h 45m Deuda Técnica)
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 text-xs font-semibold text-slate-700">
                        <div className="flex justify-between">
                          <span>Bugs Pendientes:</span>
                          <span className={totalBugs > 0 ? 'text-orange-600 font-black' : 'text-emerald-600 font-bold'}>{totalBugs}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Vulnerabilidades Críticas:</span>
                          <span className={totalVulnerabilities > 0 ? 'text-red-600 font-black' : 'text-emerald-600'}>{totalVulnerabilities}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Code Smells:</span>
                          <span className={totalCodeSmells > 0 ? 'text-indigo-600' : 'text-emerald-600'}>{totalCodeSmells}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('sonarLab')}
                    className="w-full text-center mt-6 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-4 rounded-lg transition-colors text-xs"
                  >
                    Abrir Laboratorio de Refactorización
                  </button>
                </div>

                {/* App summary guide table */}
                <div className="lg:col-span-8 bg-white rounded-xl border border-gray-200 p-6 shadow-xs space-y-4">
                  <h3 className="font-extrabold text-base text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-1.5">
                    <Database className="w-5 h-5 text-emerald-600" />
                    <span>Resumen de Entidades Clínicas Registradas</span>
                  </h3>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-gray-50 text-gray-400 font-bold uppercase tracking-wider py-2">
                          <th className="p-3">Nombre del Paciente</th>
                          <th className="p-3 text-center">Edad / Sangre</th>
                          <th className="p-3">Citas Pendientes de Atención</th>
                          <th className="p-3 text-right">Estatus Ficha</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {patients.map((pat) => {
                          const patientAppts = appointments.filter(a => a.patientId === pat.id);
                          const activeApptsCount = patientAppts.filter(a => a.status === 'Programada').length;
                          const recordsCount = records.filter(r => r.patientId === pat.id).length;

                          return (
                            <tr key={pat.id} className="hover:bg-gray-50/50 transition-colors">
                              <td className="p-3 font-semibold text-gray-900">{pat.name}</td>
                              <td className="p-3 text-center">
                                <span>{pat.age} años</span>
                                <span className="mx-1 px-1 bg-red-50 text-red-700 font-bold rounded text-[10px]">
                                  Rh {pat.bloodType}
                                </span>
                              </td>
                              <td className="p-3 text-gray-600">
                                {activeApptsCount > 0 ? (
                                  <span className="text-indigo-600 font-bold">● {activeApptsCount} agendadas</span>
                                ) : (
                                  <span className="text-gray-400">Sin consultas activas</span>
                                )}
                              </td>
                              <td className="p-3 text-right">
                                <button
                                  onClick={() => handleExplorePatientExpedient(pat.id)}
                                  className="text-emerald-600 hover:text-emerald-700 hover:underline font-bold"
                                >
                                  Ver {recordsCount} entrada(s)
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'patients' && (
            <motion.div
              key="patients"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
            >
              <PatientsModule
                patients={patients}
                onAddPatient={handleAddPatient}
                onUpdatePatient={handleUpdatePatient}
                onDeletePatient={handleDeletePatient}
                onSelectPatientTab={handleExplorePatientExpedient}
              />
            </motion.div>
          )}

          {activeTab === 'appointments' && (
            <motion.div
              key="appt"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
            >
              <AppointmentsModule
                appointments={appointments}
                patients={patients}
                onAddAppointment={handleAddAppointment}
                onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
                onDeleteAppointment={handleDeleteAppointment}
              />
            </motion.div>
          )}

          {activeTab === 'records' && (
            <motion.div
              key="recs"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
            >
              <MedicalRecordsModule
                patients={patients}
                records={records}
                onAddRecord={handleAddRecord}
                selectedPatientId={selectedPatientId}
              />
            </motion.div>
          )}

          {activeTab === 'sonarLab' && (
            <motion.div
              key="sonar"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <SonarCloudLabModule
                findings={sonarFindings}
                onRefactorFinding={handleRefactorFinding}
                onResetFindings={handleResetFindings}
              />
            </motion.div>
          )}

          {activeTab === 'sonarGuide' && (
            <motion.div
              key="sonarGuide"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <SonarCloudGuideModule />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Branding credits */}
      <footer className="bg-slate-900 text-slate-500 py-6 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Building className="w-4 h-4 text-emerald-600" />
            <span>© 2026 Plataforma de Mantenimiento de Software - Escuela de Ingeniería</span>
          </div>
          <div className="flex gap-4">
            <span className="font-mono text-gray-500">SonarCloud Quality Profile: <b>Sonar way (TypeScript/JS)</b></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
