import React, { useState } from 'react';
import { User, Patient, Doctor, Appointment, Bill, MedicalRecord, Notification } from './types';
import { 
  INITIAL_PATIENTS, 
  INITIAL_DOCTORS, 
  INITIAL_APPOINTMENTS, 
  INITIAL_BILLS, 
  INITIAL_RECORDS, 
  INITIAL_NOTIFICATIONS 
} from './mockData';
import { LoginScreen } from './components/LoginScreen';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { Dashboard } from './components/Dashboard';
import { PatientModule } from './components/PatientModule';
import { DoctorModule } from './components/DoctorModule';
import { AppointmentModule } from './components/AppointmentModule';
import { BillingModule } from './components/BillingModule';
import { RecordsModule } from './components/RecordsModule';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  // Application State
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [bills, setBills] = useState<Bill[]>(INITIAL_BILLS);
  const [records, setRecords] = useState<MedicalRecord[]>(INITIAL_RECORDS);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);

  // Patient Actions
  const handleAddPatient = (patient: Patient) => {
    setPatients([patient, ...patients]);
    addNotification('Patient Admitted', `${patient.fullName} successfully registered in system.`, 'success');
  };

  const handleUpdatePatient = (patient: Patient) => {
    setPatients(patients.map(p => p.id === patient.id ? patient : p));
    addNotification('Patient Updated', `Record for ${patient.fullName} updated.`, 'info');
  };

  const handleDeletePatient = (id: string) => {
    setPatients(patients.filter(p => p.id !== id));
    addNotification('Patient Removed', `Patient ID ${id} deleted from database.`, 'warning');
  };

  // Doctor Actions
  const handleAddDoctor = (doctor: Doctor) => {
    setDoctors([doctor, ...doctors]);
    addNotification('Specialist Added', `${doctor.fullName} added to medical staff.`, 'success');
  };

  const handleUpdateDoctor = (doctor: Doctor) => {
    setDoctors(doctors.map(d => d.id === doctor.id ? doctor : d));
    addNotification('Doctor Updated', `Profile for ${doctor.fullName} updated.`, 'info');
  };

  const handleDeleteDoctor = (id: string) => {
    setDoctors(doctors.filter(d => d.id !== id));
    addNotification('Doctor Removed', `Doctor ID ${id} removed from roster.`, 'warning');
  };

  // Appointment Actions
  const handleAddAppointment = (appointment: Appointment) => {
    setAppointments([appointment, ...appointments]);
    addNotification('Appointment Scheduled', `Visit booked for ${appointment.patientName} with ${appointment.doctorName}.`, 'success');
  };

  const handleUpdateAppointmentStatus = (id: string, status: 'Scheduled' | 'Completed' | 'Cancelled') => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status } : a));
    addNotification('Appointment Updated', `Appointment status changed to ${status}.`, 'info');
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments(appointments.filter(a => a.id !== id));
    addNotification('Appointment Cancelled', `Appointment ID ${id} cancelled.`, 'warning');
  };

  // Billing Actions
  const handleAddBill = (bill: Bill) => {
    setBills([bill, ...bills]);
    addNotification('Invoice Generated', `Invoice ${bill.id} created for ${bill.patientName}.`, 'success');
  };

  const handleUpdateBillStatus = (id: string, status: 'Paid' | 'Pending' | 'Overdue') => {
    setBills(bills.map(b => b.id === id ? { ...b, status } : b));
    addNotification('Payment Received', `Invoice ${id} marked as Paid.`, 'success');
  };

  // Record Actions
  const handleAddRecord = (record: MedicalRecord) => {
    setRecords([record, ...records]);
    addNotification('Clinical Record Added', `New medical notes saved for ${record.patientName}.`, 'success');
  };

  const addNotification = (title: string, message: string, type: 'info' | 'warning' | 'success' | 'danger') => {
    const newNotif: Notification = {
      id: `NOTIF-${Date.now()}`,
      title,
      message,
      timestamp: 'Just now',
      read: false,
      type
    };
    setNotifications([newNotif, ...notifications]);
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Hospital Operations Dashboard';
      case 'patients': return 'Patient Admissions & Records';
      case 'doctors': return 'Specialist Physician Directory';
      case 'appointments': return 'Consultation Appointment Scheduler';
      case 'billing': return 'Hospital Billing & Insurance Invoices';
      case 'records': return 'Electronic Medical Records (EMR)';
      default: return 'CuraCare System';
    }
  };

  if (!currentUser) {
    return <LoginScreen onLogin={(user) => setCurrentUser(user)} />;
  }

  return (
    <div className="flex h-screen bg-[#FAF7F7] font-sans antialiased overflow-hidden selection:bg-[#B87580] selection:text-white">
      {/* Left Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        currentUser={currentUser} 
        onLogout={() => setCurrentUser(null)} 
      />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopNav 
          title={getPageTitle()} 
          notifications={notifications} 
          currentUser={currentUser}
          onRefreshData={() => addNotification('System Refreshed', 'Database connection synchronized.', 'info')}
        />

        <main className="flex-1 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <Dashboard 
              patients={patients}
              doctors={doctors}
              appointments={appointments}
              bills={bills}
              setActiveTab={setActiveTab}
              onQuickAddPatient={() => setActiveTab('patients')}
              onQuickAddAppointment={() => setActiveTab('appointments')}
            />
          )}

          {activeTab === 'patients' && (
            <PatientModule 
              patients={patients}
              doctors={doctors}
              onAddPatient={handleAddPatient}
              onUpdatePatient={handleUpdatePatient}
              onDeletePatient={handleDeletePatient}
            />
          )}

          {activeTab === 'doctors' && (
            <DoctorModule 
              doctors={doctors}
              onAddDoctor={handleAddDoctor}
              onUpdateDoctor={handleUpdateDoctor}
              onDeleteDoctor={handleDeleteDoctor}
            />
          )}

          {activeTab === 'appointments' && (
            <AppointmentModule 
              appointments={appointments}
              patients={patients}
              doctors={doctors}
              onAddAppointment={handleAddAppointment}
              onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
              onDeleteAppointment={handleDeleteAppointment}
            />
          )}

          {activeTab === 'billing' && (
            <BillingModule 
              bills={bills}
              patients={patients}
              onAddBill={handleAddBill}
              onUpdateBillStatus={handleUpdateBillStatus}
            />
          )}

          {activeTab === 'records' && (
            <RecordsModule 
              records={records}
              patients={patients}
              doctors={doctors}
              onAddRecord={handleAddRecord}
            />
          )}
        </main>
      </div>
    </div>
  );
}
