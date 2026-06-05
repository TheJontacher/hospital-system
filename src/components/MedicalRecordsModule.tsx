import React, { useState, useEffect } from 'react';
import { Patient, MedicalRecord } from '../types';
import { MedicalRecord as MedicalRecordType } from '../types';
import { FileText, PlusCircle, User, AlertTriangle, ArrowRight, Save, Calendar, Check, Stethoscope } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MedicalRecordsModuleProps {
  patients: Patient[];
  records: MedicalRecord[];
  onAddRecord: (record: MedicalRecord) => void;
  selectedPatientId?: string;
}

export default function MedicalRecordsModule({
  patients,
  records,
  onAddRecord,
  selectedPatientId: externalSelectedPatientId
}: MedicalRecordsModuleProps) {
  const [activePatientId, setActivePatientId] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form States
  const [diagnosis, setDiagnosis] = useState('');
  const [prescription, setPrescription] = useState('');
  const [allergies, setAllergies] = useState('');
  const [notes, setNotes] = useState('');
  const [doctorSignature, setDoctorSignature] = useState('Dr. Julián Alarcón - Reg. Med 93012');
  const [successMsg, setSuccessMsg] = useState(false);

  // Sync with externals selection when coming from Patient tab click
  useEffect(() => {
    if (externalSelectedPatientId) {
      setActivePatientId(externalSelectedPatientId);
    } else if (patients.length > 0 && !activePatientId) {
      setActivePatientId(patients[0].id);
    }
  }, [externalSelectedPatientId, patients]);

  const activePatient = patients.find(p => p.id === activePatientId);
  const patientRecords = records.filter(r => r.patientId === activePatientId)
    .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()); // Newer first

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePatientId) return;
    if (!diagnosis || !prescription || !doctorSignature) {
      alert('Por favor llene los datos obligatorios (Diagnóstico, Prescripción y Médico).');
      return;
    }

    const newRec: MedicalRecord = {
      id: 'rec-' + Date.now(),
      patientId: activePatientId,
      date: new Date().toISOString().split('T')[0],
      diagnosis,
      prescription,
      allergies: allergies || 'Ninguna conocida.',
      notes,
      doctorSignature
    };

    onAddRecord(newRec);
    setDiagnosis('');
    setPrescription('');
    setAllergies('');
    setNotes('');
    setSuccessMsg(true);
    setShowAddForm(false);
    setTimeout(() => setSuccessMsg(false), 3000);
  };

  return (
    <div id="medical-records-module" className="space-y-6">
      {/* Headings */}
      <div className="pb-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Expedientes Clínicos</h2>
          <p className="text-sm text-gray-500 mt-1">
            Historial clínico, diagnósticos continuos, prescripción de fármacos e identificación de factores de riesgo.
          </p>
        </div>
      </div>

      {/* Select Patient Panel */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm flex flex-col md:flex-row items-center gap-4">
        <div className="w-full md:w-auto font-semibold text-sm text-gray-650 flex-shrink-0 flex items-center gap-1.5">
          <User className="w-4 h-4 text-emerald-600" />
          <span>Seleccionar Paciente de Entrada:</span>
        </div>
        <select
          value={activePatientId}
          onChange={(e) => {
            setActivePatientId(e.target.value);
            setShowAddForm(false);
          }}
          className="w-full md:max-w-md border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
        >
          <option value="">-- Elige un Paciente para ver su Expediente --</option>
          {patients.map(p => (
            <option key={p.id} value={p.id}>
              {p.name} (DNI: {p.dni})
            </option>
          ))}
        </select>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg flex items-center gap-2 font-medium">
          <Check className="w-4 h-4 text-emerald-600 animate-bounce" />
          ¡Entrada agregada al expediente clínico con éxito!
        </div>
      )}

      {activePatient ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patient Demographic Summary Sidebar */}
          <div className="lg:col-span-1 bg-white rounded-xl border border-gray-200 p-5 shadow-sm space-y-5 h-fit">
            <div className="pb-3 border-b border-gray-100">
              <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider block mb-1">
                Ficha Demográfica Activa
              </span>
              <h3 className="text-lg font-bold text-gray-900">{activePatient.name}</h3>
              <p className="text-xs text-gray-400 font-mono mt-0.5">DNI: {activePatient.dni}</p>
            </div>

            <div className="space-y-3.5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Edad:</span>
                <span className="font-medium text-gray-800">{activePatient.age} años</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Género:</span>
                <span className="font-medium text-gray-800">{activePatient.gender}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Grupo Sanguíneo:</span>
                <span className="px-2 py-0.5 text-xs font-bold rounded bg-red-50 text-red-700 border border-red-150">
                  RH {activePatient.bloodType}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Teléfono:</span>
                <span className="font-medium text-gray-800">{activePatient.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Correo Electrónico:</span>
                <span className="font-medium text-gray-800 text-xs truncate max-w-[160px]">{activePatient.email}</span>
              </div>
            </div>

            {/* Quick alert for allergies matching from the records */}
            {patientRecords.some(r => r.allergies && r.allergies.toLowerCase() !== 'ninguna conocida.' && r.allergies.trim() !== '') ? (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-800 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-700">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Alergias Identificadas:</span>
                </div>
                <ul className="list-disc list-inside text-xs font-medium space-y-1">
                  {patientRecords.map((r, i) => {
                    if (r.allergies && r.allergies.toLowerCase() !== 'ninguna conocida.' && r.allergies.trim() !== '') {
                      return <li key={i} className="leading-tight">{r.allergies}</li>;
                    }
                    return null;
                  })}
                </ul>
              </div>
            ) : (
              <div className="p-3 bg-gray-50 rounded-lg text-gray-500 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Sin Alergias críticas reportadas</span>
              </div>
            )}

            {!showAddForm && (
              <button
                onClick={() => setShowAddForm(true)}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm shadow-sm"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Agregar Consulta Médica</span>
              </button>
            )}
          </div>

          {/* Expedient timeline and notes */}
          <div className="lg:col-span-2 space-y-6">
            {/* Entry Creation Form */}
            <AnimatePresence>
              {showAddForm && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="bg-white rounded-xl border-2 border-emerald-500 shadow-sm p-6 space-y-6"
                >
                  <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                    <h4 className="text-base font-bold text-gray-900 flex items-center gap-2">
                      <Stethoscope className="w-5 h-5 text-emerald-600" />
                      Nueva Ficha de Consulta y Diagnóstico
                    </h4>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="text-xs font-semibold text-gray-400 hover:text-gray-600"
                    >
                      Cerrar Formulario
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        Diagnóstico Principal <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Faringoamigdalitis purulenta aguda o Esguince grado I."
                        value={diagnosis}
                        onChange={(e) => setDiagnosis(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                          Prescripción Terapéutica y Receta <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Fármaco, posología y frecuencia del tratamiento en días..."
                          value={prescription}
                          onChange={(e) => setPrescription(e.target.value)}
                          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                          Alergias o Contraindicaciones identificadas
                        </label>
                        <textarea
                          rows={4}
                          placeholder="Registrar drogas o alérgenos alimenticios, de lo contrario indicar 'Ninguna conocida'..."
                          value={allergies}
                          onChange={(e) => setAllergies(e.target.value)}
                          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        Observaciones Clínicas / Notas de Evolución
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Parámetros vitales registrados, laboratorios requeridos u observaciones..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                        Firma Médica Autorizada / Credenciales <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={doctorSignature}
                        onChange={(e) => setDoctorSignature(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono text-gray-700 bg-gray-50"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="flex items-center gap-1.5 px-5 py-2 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shadow-sm"
                      >
                        <Save className="w-4 h-4" />
                        <span>Registrar en Expediente</span>
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Historical Entries Timeline */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm space-y-6">
              <h4 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3">
                Historial Clínico Cronológico
              </h4>

              {patientRecords.length > 0 ? (
                <div className="relative pl-6 border-l-2 border-gray-150 space-y-8">
                  {patientRecords.map((rec) => (
                    <div key={rec.id} className="relative">
                      {/* Timeline Dot */}
                      <span className="absolute -left-[31px] top-1 bg-emerald-100 border-2 border-emerald-500 rounded-full w-4.5 h-4.5 flex items-center justify-center">
                        <span className="bg-emerald-650 rounded-full w-1.5 h-1.5 block"></span>
                      </span>

                      <div className="space-y-2">
                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400 font-mono">
                          <span className="flex items-center gap-1 font-semibold text-gray-650 bg-gray-100 px-2 py-0.5 rounded">
                            <Calendar className="w-3.5 h-3.5 text-gray-400" />
                            {rec.date}
                          </span>
                          <span>Entrada: {rec.id}</span>
                        </div>

                        {/* Title Diagnosis */}
                        <h5 className="text-base font-bold text-gray-950">
                          {rec.diagnosis}
                        </h5>

                        {/* Details */}
                        <div className="bg-gray-50 rounded-lg p-4 space-y-3.5 border border-gray-150">
                          <div>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                              Prescripción Farmacológica:
                            </span>
                            <p className="text-sm font-medium text-gray-800 whitespace-pre-line leading-relaxed">
                              {rec.prescription}
                            </p>
                          </div>

                          {rec.allergies && rec.allergies.toLowerCase() !== 'ninguna conocida.' && (
                            <div className="p-2 border border-red-100 bg-red-50/50 rounded-md">
                              <span className="text-[10px] font-extrabold text-red-600 uppercase tracking-wider block mb-0.5">
                                Alerta de Alergenos / Incompatibilidades:
                              </span>
                              <p className="text-xs font-bold text-red-800 leading-normal">
                                {rec.allergies}
                              </p>
                            </div>
                          )}

                          {rec.notes && (
                            <div>
                              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                                Observaciones de Evolución y Notas Clinicas:
                              </span>
                              <p className="text-sm text-gray-600 leading-normal italic">
                                "{rec.notes}"
                              </p>
                            </div>
                          )}

                          <div className="border-t border-gray-100 pt-2.5 flex items-center justify-between text-xs font-mono text-gray-400">
                            <span>Firma Clinica:</span>
                            <span className="font-semibold text-gray-600">{rec.doctorSignature}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400 font-medium">
                  <FileText className="w-12 h-12 text-gray-250 mx-auto mb-3" />
                  <p>No se registran diagnósticos ni expedientes anteriores</p>
                  <p className="text-xs text-gray-450 font-normal max-w-sm mx-auto mt-1">
                    Cree la primera ficha de antecedentes de este paciente pulsando el botón "Agregar Consulta Médica".
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 text-center py-16 px-4">
          <User className="w-12 h-12 text-gray-250 mx-auto mb-3" />
          <p className="text-gray-700 font-semibold text-base">Paciente no seleccionado</p>
          <p className="text-sm text-gray-400 mt-1 max-w-sm mx-auto">
            Por favor, cree o seleccione un paciente clínico en la barra superior para explorar sus antecedentes médicos consolidados.
          </p>
        </div>
      )}
    </div>
  );
}
