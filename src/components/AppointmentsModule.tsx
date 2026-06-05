import React, { useState } from 'react';
import { Appointment, Patient } from '../types';
import { Calculator, Calendar, Clock, Plus, Search, CheckCircle, XCircle, AlertCircle, RefreshCw, Eye, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AppointmentsModuleProps {
  appointments: Appointment[];
  patients: Patient[];
  onAddAppointment: (appointment: Appointment) => void;
  onUpdateAppointmentStatus: (id: string, status: 'Programada' | 'Completada' | 'Cancelada') => void;
  onDeleteAppointment: (id: string) => void;
}

export default function AppointmentsModule({
  appointments,
  patients,
  onAddAppointment,
  onUpdateAppointmentStatus,
  onDeleteAppointment
}: AppointmentsModuleProps) {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Todas' | 'Programada' | 'Completada' | 'Cancelada'>('Todas');

  // Form States
  const [patientId, setPatientId] = useState('');
  const [doctorName, setDoctorName] = useState('Dr. Julián Alarcón (Medicina Interna)');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');
  const [errorText, setErrorText] = useState('');

  // Pre-configured doctors list for clean selecting
  const doctors = [
    'Dr. Julián Alarcón (Medicina Interna)',
    'Dra. Elena Rostova (Cardiología)',
    'Dra. Melina Fuentes (Pediatría)',
    'Dr. Roberto Cruz (Traumatología y Ortopedia)',
    'Dra. Claudia Vaca (Ginecología)',
    'Dr. Armando Paredes (Urgencias y Emergencias)'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientId || !doctorName || !date || !time || !reason) {
      setErrorText('Por favor complete todos los datos requeridos para la cita.');
      return;
    }

    const newAppointment: Appointment = {
      id: 'appt-' + Date.now(),
      patientId,
      doctorName,
      date,
      time,
      status: 'Programada',
      reason
    };

    onAddAppointment(newAppointment);
    setPatientId('');
    setReason('');
    setDate('');
    setTime('');
    setErrorText('');
    setShowForm(false);
  };

  const getPatientName = (pId: string) => {
    const pat = patients.find(p => p.id === pId);
    return pat ? pat.name : 'Paciente No Encontrado';
  };

  const getPatientDni = (pId: string) => {
    const pat = patients.find(p => p.id === pId);
    return pat ? pat.dni : 'N/D';
  };

  const sortedAppointments = [...appointments].sort((a,b) => {
    return new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime();
  });

  const filteredAppointments = sortedAppointments.filter(appt => {
    const patientName = getPatientName(appt.patientId).toLowerCase();
    const doctorNameLower = appt.doctorName.toLowerCase();
    const matchSearch = patientName.includes(searchTerm.toLowerCase()) || doctorNameLower.includes(searchTerm.toLowerCase());
    const matchStatus = statusFilter === 'Todas' || appt.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div id="appointments-module" className="space-y-6">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Agenda de Citas Médicas</h2>
          <p className="text-sm text-gray-500 mt-1">
            Gestión y calendarización de consultas clínicas, asignación de especialistas y seguimiento de estatus.
          </p>
        </div>
        {!showForm && (
          <button
            id="book-appointment-btn"
            onClick={() => setShowForm(true)}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2.5 rounded-lg transition-colors shadow-sm self-start"
          >
            <Plus className="w-5 h-5" />
            <span>Agendar Nueva Cita</span>
          </button>
        )}
      </div>

      {/* Appointment Creation Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="bg-white rounded-xl border border-indigo-200 shadow-md p-6 space-y-6 overflow-hidden"
          >
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-600" />
                Agendar Consulta Médica Especializada
              </h3>
              <button
                type="button"
                onClick={() => { setShowForm(false); setErrorText(''); }}
                className="p-1 rounded-full hover:bg-gray-100 transition-colors text-gray-400"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {errorText && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg flex items-center gap-2 font-medium border border-red-200">
                <AlertCircle className="w-4 h-4 text-red-500" />
                {errorText}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Seleccionar Paciente <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={patientId}
                    onChange={(e) => setPatientId(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">-- Seleccionar de Pacientes Registrados --</option>
                    {patients.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} (ID: {p.dni})
                      </option>
                    ))}
                  </select>
                  {patients.length === 0 && (
                    <p className="text-xs text-red-500 mt-1.5">
                      ⚠️ Debe registrar al menos un paciente para poder agendar una cita.
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Médico Especialista <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={doctorName}
                    onChange={(e) => setDoctorName(e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {doctors.map(doc => (
                      <option key={doc} value={doc}>{doc}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Fecha de Cita <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Hora Requerida <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Motivo de la Consulta médica / Síntomas primarios <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Escriba aquí los detalles iniciales o la derivación médica..."
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => { setShowForm(false); setErrorText(''); }}
                  className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={patients.length === 0}
                  className="px-5 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Completar Agendamiento
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Listing Controls */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Filters Panel */}
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar cita por paciente o especialista..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Estado:</span>
            <div className="inline-flex rounded-lg border border-gray-200 bg-white p-0.5 shadow-xs">
              {(['Todas', 'Programada', 'Completada', 'Cancelada'] as const).map((filterOpt) => (
                <button
                  key={filterOpt}
                  onClick={() => setStatusFilter(filterOpt)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                    statusFilter === filterOpt
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {filterOpt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Container */}
        {filteredAppointments.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {filteredAppointments.map((appt) => {
              const statusColors = {
                Programada: 'bg-blue-50 text-blue-700 border-blue-200',
                Completada: 'bg-emerald-50 text-emerald-700 border-emerald-200',
                Cancelada: 'bg-rose-50 text-rose-700 border-rose-200'
              };

              return (
                <div key={appt.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50 transition-colors">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex px-2 py-0.5 text-xs font-semibold rounded-full border ${statusColors[appt.status]}`}>
                        ● {appt.status}
                      </span>
                      <span className="text-xs text-gray-400 font-mono">ID: {appt.id}</span>
                    </div>

                    <h4 className="text-base font-semibold text-gray-900 flex items-center gap-1.5 flex-wrap">
                      <span>{getPatientName(appt.patientId)}</span>
                      <span className="text-xs text-gray-400 font-mono">({getPatientDni(appt.patientId)})</span>
                    </h4>

                    <p className="text-sm font-medium text-indigo-900">{appt.doctorName}</p>
                    <p className="text-xs text-gray-500 max-w-xl italic">"{appt.reason}"</p>
                  </div>

                  <div className="flex flex-row md:flex-col items-start md:items-end justify-between md:justify-center gap-3 border-t md:border-t-0 pt-3 md:pt-0 border-gray-150">
                    <div className="flex items-center md:justify-end gap-3 font-mono text-sm text-gray-600">
                      <span className="flex items-center gap-1.5 bg-gray-100 px-2.5 py-1 rounded-md">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        {appt.date}
                      </span>
                      <span className="flex items-center gap-1.5 bg-gray-100 px-2.5 py-1 rounded-md">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        {appt.time}
                      </span>
                    </div>

                    {/* Quick States Updates */}
                    <div className="flex items-center gap-1.5">
                      {appt.status === 'Programada' && (
                        <>
                          <button
                            title="Marcar como Completada"
                            onClick={() => onUpdateAppointmentStatus(appt.id, 'Completada')}
                            className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 border border-emerald-200 rounded-md transition-colors"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>Atendido</span>
                          </button>
                          <button
                            title="Cancelar Cita"
                            onClick={() => {
                              if (confirm('¿Seguro que desea cancelar esta cita programada?')) {
                                onUpdateAppointmentStatus(appt.id, 'Cancelada');
                              }
                            }}
                            className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-red-500 hover:text-red-700 hover:bg-red-50 border border-red-200 rounded-md transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Cancelar</span>
                          </button>
                        </>
                      )}
                      
                      {appt.status !== 'Programada' && (
                        <button
                          title="Restablecer a Programada"
                          onClick={() => onUpdateAppointmentStatus(appt.id, 'Programada')}
                          className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-gray-500 hover:text-gray-700 hover:bg-gray-100 border border-gray-200 rounded-md transition-colors"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Re-agendar</span>
                        </button>
                      )}

                      <button
                        title="Eliminar registro físico de cita"
                        onClick={() => {
                          if (confirm('¿Desea remover este registro? Esta acción borrará la cita de forma permanente.')) {
                            onDeleteAppointment(appt.id);
                          }
                        }}
                        className="p-1 px-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded border border-gray-200 hover:border-red-200 transition-colors ml-2"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 px-4">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-700 font-medium">No se registran citas médicas coincidentes</p>
            <p className="text-xs text-gray-400 mt-1">
              Intente flexibilizar sus filtros de estado o agende una nueva consulta pulsando "Agendar Nueva Cita".
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
