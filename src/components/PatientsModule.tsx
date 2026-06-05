import React, { useState } from 'react';
import { Patient } from '../types';
import { UserPlus, Search, Edit2, Trash2, Calendar, FileText, CheckCircle, AlertCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PatientsModuleProps {
  patients: Patient[];
  onAddPatient: (patient: Patient) => void;
  onUpdatePatient: (patient: Patient) => void;
  onDeletePatient: (id: string) => void;
  onSelectPatientTab: (patientId: string) => void;
}

export default function PatientsModule({
  patients,
  onAddPatient,
  onUpdatePatient,
  onDeletePatient,
  onSelectPatientTab
}: PatientsModuleProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  
  // Form States
  const [dni, setDni] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState<number>(30);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState<'Masculino' | 'Femenino' | 'Otro'>('Femenino');
  const [bloodType, setBloodType] = useState('O+');
  const [notification, setNotification] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const resetForm = () => {
    setDni('');
    setName('');
    setAge(30);
    setEmail('');
    setPhone('');
    setGender('Femenino');
    setBloodType('O+');
    setEditingPatient(null);
  };

  const showNotification = (type: 'success' | 'error', text: string) => {
    setNotification({ type, text });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleEdit = (patient: Patient) => {
    setEditingPatient(patient);
    setDni(patient.dni);
    setName(patient.name);
    setAge(patient.age);
    setEmail(patient.email);
    setPhone(patient.phone);
    setGender(patient.gender);
    setBloodType(patient.bloodType);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dni || !name || !email || !phone) {
      showNotification('error', 'Por favor complete todos los campos obligatorios.');
      return;
    }

    if (editingPatient) {
      const updated: Patient = {
        ...editingPatient,
        dni,
        name,
        age,
        email,
        phone,
        gender,
        bloodType
      };
      onUpdatePatient(updated);
      showNotification('success', '¡Paciente actualizado con éxito!');
    } else {
      const isDuplicate = patients.some(p => p.dni === dni);
      if (isDuplicate) {
        showNotification('error', 'Ya existe un paciente registrado con esta cédula/DNI.');
        return;
      }

      const newPatient: Patient = {
        id: 'pat-' + Date.now(),
        dni,
        name,
        age,
        email,
        phone,
        gender,
        bloodType,
        dateRegistered: new Date().toISOString().split('T')[0]
      };
      onAddPatient(newPatient);
      showNotification('success', '¡Paciente registrado con éxito!');
    }

    resetForm();
    setShowForm(false);
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.dni.includes(searchTerm)
  );

  return (
    <div id="pacientes-module" className="space-y-6">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Registro de Pacientes</h2>
          <p className="text-sm text-gray-500 mt-1">
            Administre los datos demográficos y de contacto de la población de pacientes clínicos.
          </p>
        </div>
        {!showForm && (
          <button
            id="register-patient-btn"
            onClick={() => { resetForm(); setShowForm(true); }}
            className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-4 py-2.5 rounded-lg transition-colors shadow-sm self-start"
          >
            <UserPlus className="w-5 h-5" />
            <span>Registrar Nuevo Paciente</span>
          </button>
        )}
      </div>

      {/* Notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`p-4 rounded-lg flex items-center gap-3 shadow-md ${
              notification.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {notification.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            )}
            <p className="text-sm font-medium">{notification.text}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Patient Form Container */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">
              <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-emerald-600" />
                  {editingPatient ? 'Editar Registro de Paciente' : 'Formulario de Registro Médico'}
                </h3>
                <button
                  type="button"
                  onClick={() => { resetForm(); setShowForm(false); }}
                  className="p-1 rounded-full hover:bg-gray-100 transition-colors text-gray-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Cédula / Pasaporte / DNI <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={dni}
                    onChange={(e) => setDni(e.target.value)}
                    placeholder="Ej: 098765432-1"
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Nombre Completo <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Apellidos y Nombres"
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Edad <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    max="125"
                    value={age}
                    onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Género
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Femenino">Femenino</option>
                    <option value="Masculino">Masculino</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Grupo Sanguíneo
                  </label>
                  <select
                    value={bloodType}
                    onChange={(e) => setBloodType(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Correo Electrónico <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="paciente@mail.com"
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Número de Contacto <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej: +593 99 876 5432"
                    className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => { resetForm(); setShowForm(false); }}
                  className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shadow-sm"
                >
                  {editingPatient ? 'Guardar Cambios' : 'Completar Registro'}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive List section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Search Bar */}
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar paciente por Nombre o Identificación..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.0 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <span className="text-xs text-gray-500 font-mono">
            Registrados: {filteredPatients.length} / {patients.length}
          </span>
        </div>

        {/* Table representation */}
        {filteredPatients.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-400 font-semibold text-xs border-b border-gray-200 uppercase tracking-wider">
                  <th className="py-4 px-6">Identificación</th>
                  <th className="py-4 px-6">Paciente</th>
                  <th className="py-4 px-6 text-center">Edad / Sexo</th>
                  <th className="py-4 px-6">Grupo Sanguíneo</th>
                  <th className="py-4 px-6">Información de Contacto</th>
                  <th className="py-4 px-6 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="py-4 px-6 font-mono text-xs font-semibold text-gray-600">
                      {patient.dni}
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-semibold text-gray-900">{patient.name}</div>
                      <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-0.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Ingreso: {patient.dateRegistered}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span className="text-sm text-gray-700">{patient.age} años</span>
                      <span className="mx-1.5 text-gray-300">|</span>
                      <span className="text-xs text-gray-500 font-medium">{patient.gender}</span>
                    </td>
                    <td className="py-4 px-6 text-center sm:text-left">
                      <span className="inline-flex items-center justify-center px-2.5 py-1 text-xs font-semibold rounded-full bg-red-50 text-red-700 border border-red-100">
                        Rh {patient.bloodType}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-xs">
                      <div className="text-gray-700 font-medium">{patient.phone}</div>
                      <div className="text-gray-400 mt-0.5">{patient.email}</div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex justify-end gap-2 shrink-0">
                        <button
                          title="Explorar Expediente Médico"
                          onClick={() => onSelectPatientTab(patient.id)}
                          className="p-1.5 rounded-md hover:bg-emerald-50 text-emerald-600 hover:text-emerald-700 transition-colors"
                        >
                          <FileText className="w-4 h-4" />
                        </button>
                        <button
                          title="Editar Datos"
                          onClick={() => handleEdit(patient)}
                          className="p-1.5 rounded-md hover:bg-amber-50 text-amber-600 hover:text-amber-700 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          title="Remover Registro"
                          onClick={() => {
                            if (confirm(`¿Está seguro de remover a ${patient.name}? Se desvincularán sus citas y expedientes.`)) {
                              onDeletePatient(patient.id);
                              showNotification('success', 'Registro de paciente eliminado.');
                            }
                          }}
                          className="p-1.5 rounded-md hover:bg-red-50 text-red-500 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 px-4">
            <UserPlus className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-700 font-medium">No se encontraron pacientes registrados</p>
            <p className="text-xs text-gray-400 mt-1">
              Pruebe cambiando el filtro de búsqueda o registre un nuevo paciente con el botón superior.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
