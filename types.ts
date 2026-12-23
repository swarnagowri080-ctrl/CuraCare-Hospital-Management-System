export type UserRole = 'Administrator' | 'Doctor' | 'Receptionist' | 'Billing Officer';

export interface User {
  username: string;
  role: UserRole;
  fullName: string;
  department: string;
}

export interface Patient {
  id: string;
  fullName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contactNumber: string;
  bloodGroup: string;
  address: string;
  roomNumber: string;
  admissionDate: string;
  status: 'Admitted' | 'Discharged' | 'Critical' | 'Outpatient';
  assignedDoctorId: string;
  assignedDoctorName: string;
  medicalHistory: string;
}

export interface Doctor {
  id: string;
  fullName: string;
  specialization: string;
  department: string;
  contactNumber: string;
  email: string;
  availability: string;
  status: 'Available' | 'On Leave' | 'In Surgery';
  consultationFee: number;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  reason: string;
}

export interface BillItem {
  id: string;
  description: string;
  category: 'Consultation' | 'Room' | 'Pharmacy' | 'Laboratory' | 'Surgery' | 'Other';
  amount: number;
  quantity: number;
}

export interface Bill {
  id: string;
  patientId: string;
  patientName: string;
  issueDate: string;
  dueDate: string;
  items: BillItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  paymentMethod?: 'Cash' | 'Credit Card' | 'Insurance' | 'UPI';
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  visitDate: string;
  diagnosis: string;
  prescription: string;
  vitalSigns: {
    bp: string;
    temperature: string;
    pulse: string;
    weight: string;
  };
  notes: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'warning' | 'success' | 'danger';
}
