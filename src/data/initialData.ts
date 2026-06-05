import { Patient, Appointment, MedicalRecord, SonarFinding } from '../types';

export const initialPatients: Patient[] = [
  {
    id: 'pat-1',
    dni: '098765432-1',
    name: 'María Alejandra Delgado Vera',
    age: 34,
    email: 'maria.delgado@email.com',
    phone: '+593 99 876 5432',
    gender: 'Femenino',
    bloodType: 'O+',
    dateRegistered: '2026-03-12'
  },
  {
    id: 'pat-2',
    dni: '172635489-0',
    name: 'Carlos Alberto Espinoza Ruiz',
    age: 45,
    email: 'carlos.espinoza@email.com',
    phone: '+593 98 123 4567',
    gender: 'Masculino',
    bloodType: 'A-',
    dateRegistered: '2026-04-20'
  },
  {
    id: 'pat-3',
    dni: '081234987-6',
    name: 'Sofía Isabella Jiménez Torres',
    age: 8,
    email: 'tutor.sofia@email.com',
    phone: '+593 95 456 7890',
    gender: 'Femenino',
    bloodType: 'B+',
    dateRegistered: '2026-05-15'
  }
];

export const initialAppointments: Appointment[] = [
  {
    id: 'appt-1',
    patientId: 'pat-1',
    doctorName: 'Dra. Elena Rostova (Cardiología)',
    date: '2026-06-10',
    time: '09:30',
    status: 'Programada',
    reason: 'Chequeo de rutina post-tratamiento de arritmia leve.'
  },
  {
    id: 'appt-2',
    patientId: 'pat-2',
    doctorName: 'Dr. Julián Alarcón (Medicina Interna)',
    date: '2026-06-08',
    time: '11:00',
    status: 'Programada',
    reason: 'Control de hipertensión arterial y revisión de exámenes laboratoriales.'
  },
  {
    id: 'appt-3',
    patientId: 'pat-3',
    doctorName: 'Dra. Melina Fuentes (Pediatría)',
    date: '2026-06-05',
    time: '14:15',
    status: 'Completada',
    reason: 'Consulta pediátrica de control anual de crecimiento y peso.'
  }
];

export const initialMedicalRecords: MedicalRecord[] = [
  {
    id: 'rec-1',
    patientId: 'pat-1',
    date: '2026-03-12',
    diagnosis: 'Arritmia sinusal idiopática transitoria.',
    prescription: 'Bisoprolol 5mg - 1 tableta diaria por las mañanas durante 3 meses.',
    allergies: 'Penicilina, Sulfa',
    notes: 'Paciente hemodinámicamente estable. Se recomiendan actividades físicas de baja intensidad y control del estrés cotidiano.',
    doctorSignature: 'Dra. Elena Rostova - Reg. Med 84729'
  },
  {
    id: 'rec-2',
    patientId: 'pat-2',
    date: '2026-04-22',
    diagnosis: 'Hipertensión arterial Estadio A.',
    prescription: 'Losartán 50mg - 1 tableta diaria por las noches.',
    allergies: 'Ninguna conocida.',
    notes: 'Iniciar terapia nutricional reducida en sodio (sal de mesa) por 30 días. Monitorear presión arterial diariamente en casa.',
    doctorSignature: 'Dr. Julián Alarcón - Reg. Med 93012'
  }
];

export const initialSonarFindings: SonarFinding[] = [
  {
    id: 'sonar-1',
    title: 'Inyección SQL por concatenación de parámetros',
    type: 'Vulnerability',
    severity: 'Bloqueante',
    file: 'src/db/DatabaseService.js',
    description: 'Concatenar cadenas de texto recibidas directamente del usuario para construir una consulta SQL permite inyección de código SQL maligno.',
    beforeCode: `// ANTES (CÓDIGO VULNERABLE)
function buscarPacientePorNombre(nombreUsuario) {
  // VULNERABILIDAD CRÍTICA: Concatenación directa de entradas de usuario
  // Un atacante podría enviar: "ANY_VALUE' OR '1'='1" y vaciar/retornar toda la base de datos
  const query = "SELECT * FROM pacientes WHERE nombre = '" + nombreUsuario + "'";
  
  return db.executeRawQuery(query);
}`,
    afterCode: `// DESPUÉS (CÓDIGO REFACTORIZADO Y SEGURO)
function buscarPacientePorNombre(nombreUsuario) {
  // SOLUCIÓN: Uso de Consultas Parametrizadas (Parameterized/Prepared Statements)
  // El motor de base de datos trata el valor como un string literal, previniendo la inyección SQL.
  const query = "SELECT * FROM pacientes WHERE nombre = ?";
  
  return db.executeQuery(query, [nombreUsuario]);
}`,
    explanation: 'El análisis de seguridad indica que usar strings concatenados directamente en consultas a bases de datos expone al sistema a la filtración de credenciales u obtención no autorizada de expedientes de salud protegidos (HIPAA/Regulaciones médicas). El uso de consultas parametrizadas neutraliza por completo esta inyección.',
    refactored: false,
    debtReduction: '1h 30min'
  },
  {
    id: 'sonar-2',
    title: 'Bucle infinito por variable de control estática',
    type: 'Bug',
    severity: 'Crítica',
    file: 'src/utils/ReportScheduler.js',
    description: 'Se detecta un bucle donde la variable de actualización de estado no se incrementa adecuadamente bajo ciertas condiciones de error médico, resultando en congelamiento de CPU.',
    beforeCode: `// ANTES (CÓDIGO CON BUG LOGICO)
function procesarCitasExpiradas(citas) {
  let i = 0;
  while (i < citas.length) {
    let cita = citas[i];
    if (cita.estado === 'VENCIDA') {
      notificarPaciente(cita.email);
      cancelarCita(cita.id);
    }
    // BUG: Si la cita no tiene estado 'VENCIDA', no se incrementa la variable 'i'
    // generando un Loop Infinito que satura el hilo principal del servidor de aplicaciones
    if (cita.estado === 'VENCIDA') {
      i++;
    }
  }
}`,
    afterCode: `// DESPUÉS (CÓDIGO REFACTORIZADO CORRECTAMENTE)
function procesarCitasExpiradas(citas) {
  // SOLUCIÓN: Garantizar el incremento en cada iteración
  // O mejor aún, utilizar iteradores modernos como for...of o for standard
  for (let i = 0; i < citas.length; i++) {
    const cita = citas[i];
    if (cita.estado === 'VENCIDA') {
      notificarPaciente(cita.email);
      cancelarCita(cita.id);
    }
  }
}`,
    explanation: 'El bucle original generaba condiciones de denegación de servicio (DoS) localizadas cuando el sistema de citas atendía a pacientes estables, bloqueando la atención hospitalaria. Se solucionó sustituyendo el bucle condicional manual por una estructura indexada determinista.',
    refactored: false,
    debtReduction: '45min'
  },
  {
    id: 'sonar-3',
    title: 'Complejidad Ciclomática Excesiva (Código Spaghetti)',
    type: 'Code Smell',
    severity: 'Mayor',
    file: 'src/helpers/RecordValidator.js',
    description: 'La función evaluarPrioridadUrgencia tiene una complejidad cognitiva de 18 (>10 max recomendado). Contiene demasiadas estructuras condicionales anidadas (if anidados) dificultando el mantenimiento correctivo futuro.',
    beforeCode: `// ANTES (CÓDIGO DIFÍCIL DE MANTENER - CODE SMELL)
function evaluarPrioridadUrgencia(paciente) {
  if (paciente.edad > 65) {
    if (paciente.temperatura > 38.5) {
      if (paciente.sintomas.incluye('dolor-pecho')) {
        return 'CRÍTI_A_NIVEL_1';
      } else {
        return 'NIVEL_2';
      }
    } else {
      if (paciente.sintomas.incluye('dolor-pecho')) {
        return 'NIVEL_1';
      } else {
        return 'NIVEL_3';
      }
    }
  } else {
    if (paciente.temperatura > 39) {
      return 'NIVEL_2';
    } else {
      return 'NIVEL_4';
    }
  }
}`,
    afterCode: `// DESPUÉS (CÓDIGO MODULAR, CLEAN CODE Y DECLARATIVO)
function evaluarPrioridadUrgencia(paciente) {
  // SOLUCIÓN: Cláusulas de Guarda y Condiciones Simples aplanadas
  const tieneDolorPecho = paciente.sintomas.incluye('dolor-pecho');
  const esAdultoMayor = paciente.edad > 65;
  const fiebreAlta = paciente.temperatura > 38.5;

  if (esAdultoMayor && fiebreAlta && tieneDolorPecho) return 'CRÍTI_A_NIVEL_1';
  if (esAdultoMayor && tieneDolorPecho) return 'NIVEL_1';
  if (fiebreAlta || (esAdultoMayor && fiebreAlta)) return 'NIVEL_2';
  if (esAdultoMayor) return 'NIVEL_3';
  
  return 'NIVEL_4';
}`,
    explanation: 'La complejidad ciclomática de SonarQube nos advierte que esta función es propensa a fallos involuntarios durante el mantenimiento porque es difícil de seguir mentalmente y requiere escribir demasiadas pruebas unitarias. La refactorización aplana las decisiones y las autodocumenta.',
    refactored: false,
    debtReduction: '30min'
  }
];
