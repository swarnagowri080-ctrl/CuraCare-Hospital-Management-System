import { Patient, Doctor, Appointment, Bill, MedicalRecord, Notification, User } from './types';

export const INITIAL_USERS: User[] = [
  { username: 'admin', role: 'Administrator', fullName: 'Dr. Elizabeth Vance', department: 'Hospital Administration' },
  { username: 'doctor', role: 'Doctor', fullName: 'Dr. Robert Chen', department: 'Cardiology' },
  { username: 'reception', role: 'Receptionist', fullName: 'Sarah Jenkins', department: 'Front Desk' },
  { username: 'billing', role: 'Billing Officer', fullName: 'Michael Ross', department: 'Finance & Accounts' }
];

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'DOC-101',
    fullName: 'Dr. Robert Chen',
    specialization: 'Senior Cardiologist',
    department: 'Cardiology',
    contactNumber: '+1 (555) 234-5678',
    email: 'r.chen@aegiscare.hospital',
    availability: 'Mon - Fri, 09:00 - 15:00',
    status: 'Available',
    consultationFee: 150
  },
  {
    id: 'DOC-102',
    fullName: 'Dr. Alistair Sterling',
    specialization: 'Neurological Surgeon',
    department: 'Neurology',
    contactNumber: '+1 (555) 345-6789',
    email: 'a.sterling@aegiscare.hospital',
    availability: 'Tue, Thu, Sat, 10:00 - 16:00',
    status: 'In Surgery',
    consultationFee: 200
  },
  {
    id: 'DOC-103',
    fullName: 'Dr. Eleanor Vance',
    specialization: 'Pediatric Specialist',
    department: 'Pediatrics',
    contactNumber: '+1 (555) 456-7890',
    email: 'e.vance@aegiscare.hospital',
    availability: 'Mon - Sat, 08:30 - 14:00',
    status: 'Available',
    consultationFee: 120
  },
  {
    id: 'DOC-104',
    fullName: 'Dr. Marcus Thorne',
    specialization: 'Orthopedic Surgeon',
    department: 'Orthopedics',
    contactNumber: '+1 (555) 567-8901',
    email: 'm.thorne@aegiscare.hospital',
    availability: 'Mon, Wed, Fri, 11:00 - 18:00',
    status: 'Available',
    consultationFee: 180
  },
  {
    id: 'DOC-105',
    fullName: 'Dr. Sophia Martinez',
    specialization: 'General Physician',
    department: 'Internal Medicine',
    contactNumber: '+1 (555) 678-9012',
    email: 's.martinez@aegiscare.hospital',
    availability: 'Mon - Fri, 08:00 - 16:00',
    status: 'On Leave',
    consultationFee: 100
  }
];

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'PAT-501',
    fullName: 'Arthur Pendelton',
    age: 58,
    gender: 'Male',
    contactNumber: '+1 (555) 111-2233',
    bloodGroup: 'A+',
    address: '742 Evergreen Terrace, Springfield',
    roomNumber: 'Ward 3, Bed 12',
    admissionDate: '2026-12-18',
    status: 'Admitted',
    assignedDoctorId: 'DOC-101',
    assignedDoctorName: 'Dr. Robert Chen',
    medicalHistory: 'Hypertension, Mild Myocardial Infarction in 2024. Allergic to Penicillin.'
  },
  {
    id: 'PAT-502',
    fullName: 'Beatrice Hawthorne',
    age: 42,
    gender: 'Female',
    contactNumber: '+1 (555) 222-3344',
    bloodGroup: 'O-',
    address: '108 Meadow Lane, Oakridge',
    roomNumber: 'ICU-04',
    admissionDate: '2026-12-20',
    status: 'Critical',
    assignedDoctorId: 'DOC-102',
    assignedDoctorName: 'Dr. Alistair Sterling',
    medicalHistory: 'Severe migraine, post-concussion observation.'
  },
  {
    id: 'PAT-503',
    fullName: 'Charles Montgomery',
    age: 31,
    gender: 'Male',
    contactNumber: '+1 (555) 333-4455',
    bloodGroup: 'B+',
    address: '55 Grand Avenue, Metropolis',
    roomNumber: 'Ward 1, Bed 05',
    admissionDate: '2026-12-21',
    status: 'Admitted',
    assignedDoctorId: 'DOC-104',
    assignedDoctorName: 'Dr. Marcus Thorne',
    medicalHistory: 'Fractured right tibia sustained during soccer match.'
  },
  {
    id: 'PAT-504',
    fullName: 'Diana Ross-Geller',
    age: 29,
    gender: 'Female',
    contactNumber: '+1 (555) 444-5566',
    bloodGroup: 'AB+',
    address: '15 Central Park West, New York',
    roomNumber: 'OPD-2',
    admissionDate: '2026-12-22',
    status: 'Outpatient',
    assignedDoctorId: 'DOC-103',
    assignedDoctorName: 'Dr. Eleanor Vance',
    medicalHistory: 'Seasonal asthma flare-up. Responding well to bronchodilators.'
  },
  {
    id: 'PAT-505',
    fullName: 'Evelyn Sterling',
    age: 67,
    gender: 'Female',
    contactNumber: '+1 (555) 555-6677',
    bloodGroup: 'O+',
    address: '89 Willow Creek Rd, Seattle',
    roomNumber: 'Ward 2, Bed 08',
    admissionDate: '2026-12-15',
    status: 'Discharged',
    assignedDoctorId: 'DOC-105',
    assignedDoctorName: 'Dr. Sophia Martinez',
    medicalHistory: 'Type 2 Diabetes Mellitus, controlled with oral hypoglycemics.'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-901',
    patientId: 'PAT-501',
    patientName: 'Arthur Pendelton',
    doctorId: 'DOC-101',
    doctorName: 'Dr. Robert Chen',
    appointmentDate: '2026-12-23',
    appointmentTime: '09:30 AM',
    status: 'Scheduled',
    reason: 'Post-operative cardiac review and ECG checkup.'
  },
  {
    id: 'APT-902',
    patientId: 'PAT-504',
    patientName: 'Diana Ross-Geller',
    doctorId: 'DOC-103',
    doctorName: 'Dr. Eleanor Vance',
    appointmentDate: '2026-12-23',
    appointmentTime: '11:00 AM',
    status: 'Scheduled',
    reason: 'Pediatric allergy consultation.'
  },
  {
    id: 'APT-903',
    patientId: 'PAT-502',
    patientName: 'Beatrice Hawthorne',
    doctorId: 'DOC-102',
    doctorName: 'Dr. Alistair Sterling',
    appointmentDate: '2026-12-22',
    appointmentTime: '02:15 PM',
    status: 'Completed',
    reason: 'Neurological reflex and cranial nerve assessment.'
  },
  {
    id: 'APT-904',
    patientId: 'PAT-503',
    patientName: 'Charles Montgomery',
    doctorId: 'DOC-104',
    doctorName: 'Dr. Marcus Thorne',
    appointmentDate: '2026-12-22',
    appointmentTime: '04:00 PM',
    status: 'Completed',
    reason: 'Cast removal and orthopedic rehabilitation briefing.'
  }
];

export const INITIAL_BILLS: Bill[] = [
  {
    id: 'INV-2026-001',
    patientId: 'PAT-501',
    patientName: 'Arthur Pendelton',
    issueDate: '2026-12-18',
    dueDate: '2026-12-25',
    items: [
      { id: 'ITM-1', description: 'Emergency Room Admission & Triage', category: 'Room', amount: 350, quantity: 1 },
      { id: 'ITM-2', description: 'Cardiology Specialist Consultation', category: 'Consultation', amount: 150, quantity: 1 },
      { id: 'ITM-3', description: 'ECG & Echocardiogram Test Suite', category: 'Laboratory', amount: 280, quantity: 1 },
      { id: 'ITM-4', description: 'Intravenous Anti-hypertensives & Monitored Care', category: 'Pharmacy', amount: 220, quantity: 2 }
    ],
    subtotal: 1220,
    tax: 61,
    discount: 50,
    total: 1231,
    status: 'Pending',
    paymentMethod: 'Insurance'
  },
  {
    id: 'INV-2026-002',
    patientId: 'PAT-505',
    patientName: 'Evelyn Sterling',
    issueDate: '2026-12-15',
    dueDate: '2026-12-22',
    items: [
      { id: 'ITM-5', description: 'General Ward Stay (7 Days)', category: 'Room', amount: 200, quantity: 7 },
      { id: 'ITM-6', description: 'Internal Medicine Consultations', category: 'Consultation', amount: 100, quantity: 4 },
      { id: 'ITM-7', description: 'Blood Glucose Monitoring & Insulin Pack', category: 'Pharmacy', amount: 310, quantity: 1 }
    ],
    subtotal: 2110,
    tax: 105.5,
    discount: 100,
    total: 2115.5,
    status: 'Paid',
    paymentMethod: 'Credit Card'
  }
];

export const INITIAL_RECORDS: MedicalRecord[] = [
  {
    id: 'REC-301',
    patientId: 'PAT-501',
    patientName: 'Arthur Pendelton',
    doctorId: 'DOC-101',
    doctorName: 'Dr. Robert Chen',
    visitDate: '2026-12-18',
    diagnosis: 'Acute Coronary Syndrome / Stage 2 Hypertension',
    prescription: 'Aspirin 81mg daily, Atorvastatin 40mg nocturnal, Lisinopril 10mg daily',
    vitalSigns: { bp: '158/98 mmHg', temperature: '98.6 °F', pulse: '88 bpm', weight: '78 kg' },
    notes: 'Patient presented with central chest discomfort and shortness of breath. Immediate ECG performed.'
  },
  {
    id: 'REC-302',
    patientId: 'PAT-502',
    patientName: 'Beatrice Hawthorne',
    doctorId: 'DOC-102',
    doctorName: 'Dr. Alistair Sterling',
    visitDate: '2026-12-20',
    diagnosis: 'Severe Intracranial Migraine & Concussion',
    prescription: 'Sumatriptan 50mg as needed, Magnesium Glycinate supplement',
    vitalSigns: { bp: '122/80 mmHg', temperature: '98.4 °F', pulse: '74 bpm', weight: '62 kg' },
    notes: 'CT scan negative for hemorrhage. Strict bed rest recommended in darkened room.'
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'NOTIF-1',
    title: 'Emergency Admission',
    message: 'Patient Beatrice Hawthorne admitted to ICU-04 under Dr. Alistair Sterling.',
    timestamp: '2 hours ago',
    read: false,
    type: 'danger'
  },
  {
    id: 'NOTIF-2',
    title: 'Doctor Schedule Update',
    message: 'Dr. Sophia Martinez is on leave from Dec 22 to Dec 24.',
    timestamp: '5 hours ago',
    read: false,
    type: 'warning'
  },
  {
    id: 'NOTIF-3',
    title: 'Bill Paid Successfully',
    message: 'Invoice INV-2026-002 for Evelyn Sterling ($2,115.50) marked as Paid.',
    timestamp: '1 day ago',
    read: true,
    type: 'success'
  }
];
