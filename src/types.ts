export interface Patient {
  id: string;
  dni: string; // Documento de Identidad / Cédula
  name: string;
  age: number;
  email: string;
  phone: string;
  gender: 'Masculino' | 'Femenino' | 'Otro';
  bloodType: string;
  dateRegistered: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'Programada' | 'Completada' | 'Cancelada';
  reason: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  date: string;
  diagnosis: string;
  prescription: string;
  allergies: string;
  notes: string;
  doctorSignature: string;
}

export interface SonarFinding {
  id: string;
  title: string;
  type: 'Bug' | 'Vulnerability' | 'Code Smell';
  severity: 'Bloqueante' | 'Crítica' | 'Mayor' | 'Menor';
  file: string;
  description: string;
  beforeCode: string;
  afterCode: string;
  explanation: string;
  refactored: boolean;
  debtReduction: string; // p.ej., "2h", "45min"
}
