import React from 'react';
import { Patient, Doctor, Appointment, Bill } from '../types';
import { Users, UserCheck, Calendar, Receipt, HeartPulse, AlertTriangle, TrendingUp, ArrowUpRight, Plus, Activity } from 'lucide-react';
import { ActiveTab } from './Sidebar';

interface DashboardProps {
  patients: Patient[];
  doctors: Doctor[];
  appointments: Appointment[];
  bills: Bill[];
  setActiveTab: (tab: ActiveTab) => void;
  onQuickAddPatient: () => void;
  onQuickAddAppointment: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  patients,
  doctors,
  appointments,
  bills,
  setActiveTab,
  onQuickAddPatient,
  onQuickAddAppointment
}) => {
  const admittedPatients = patients.filter(p => p.status === 'Admitted' || p.status === 'Critical');
  const dischargedPatients = patients.filter(p => p.status === 'Discharged');
  const pendingBillsCount = bills.filter(b => b.status === 'Pending').length;
  const todayAppointments = appointments.filter(a => a.status === 'Scheduled');

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="p-8 space-y-8 bg-[#FAF7F7] min-h-[calc(100vh-4rem)]">
      
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-[#B87580] to-[#D49AA3] rounded-2xl p-8 text-white shadow-lg relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-12 translate-y-12">
          <HeartPulse size={320} />
        </div>
        <div className="z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-medium mb-3 backdrop-blur-sm">
            <Activity size={14} />
            <span>Hospital Operational Status: Optimal (99.8% System Integrity)</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome Back, Medical Director</h1>
          <p className="text-[#F5E5E5] text-sm max-w-xl">
            Today is {currentDate}. All hospital departments are active with 4 attending specialists and synchronized electronic medical records.
          </p>
        </div>

        <div className="flex items-center gap-3 z-10">
          <button
            onClick={onQuickAddPatient}
            className="px-4 py-2.5 bg-white text-[#B87580] hover:bg-[#F5E5E5] font-semibold rounded-xl text-xs shadow transition flex items-center gap-2"
          >
            <Plus size={16} />
            <span>Admit New Patient</span>
          </button>
          <button
            onClick={onQuickAddAppointment}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-xs border border-white/30 backdrop-blur-sm transition flex items-center gap-2"
          >
            <Calendar size={16} />
            <span>Schedule Appointment</span>
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Total Patients */}
        <div 
          onClick={() => setActiveTab('patients')}
          className="bg-white p-6 rounded-2xl border border-[#EADDE0] shadow-xs hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-[#777078] uppercase tracking-wider">Total Patients</span>
            <div className="w-10 h-10 rounded-xl bg-[#F5E5E5] text-[#B87580] flex items-center justify-center group-hover:scale-110 transition">
              <Users size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-[#343039] mb-1">{patients.length}</div>
          <div className="flex items-center gap-1.5 text-xs text-[#4C9675] font-medium">
            <TrendingUp size={14} />
            <span>+12% from last month</span>
          </div>
        </div>

        {/* Card 2: Admitted Patients */}
        <div 
          onClick={() => setActiveTab('patients')}
          className="bg-white p-6 rounded-2xl border border-[#EADDE0] shadow-xs hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-[#777078] uppercase tracking-wider">Admitted & ICU</span>
            <div className="w-10 h-10 rounded-xl bg-[#FAF7F7] text-[#D49B52] border border-[#EADDE0] flex items-center justify-center group-hover:scale-110 transition">
              <HeartPulse size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-[#343039] mb-1">{admittedPatients.length}</div>
          <div className="flex items-center gap-1.5 text-xs text-[#777078]">
            <span>Active bed occupancy rate</span>
          </div>
        </div>

        {/* Card 3: Active Doctors */}
        <div 
          onClick={() => setActiveTab('doctors')}
          className="bg-white p-6 rounded-2xl border border-[#EADDE0] shadow-xs hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-[#777078] uppercase tracking-wider">Specialist Doctors</span>
            <div className="w-10 h-10 rounded-xl bg-[#F5E5E5] text-[#B87580] flex items-center justify-center group-hover:scale-110 transition">
              <UserCheck size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-[#343039] mb-1">{doctors.length}</div>
          <div className="flex items-center gap-1.5 text-xs text-[#4C9675] font-medium">
            <span>4 on duty today</span>
          </div>
        </div>

        {/* Card 4: Appointments */}
        <div 
          onClick={() => setActiveTab('appointments')}
          className="bg-white p-6 rounded-2xl border border-[#EADDE0] shadow-xs hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-[#777078] uppercase tracking-wider">Scheduled Visits</span>
            <div className="w-10 h-10 rounded-xl bg-[#FAF7F7] text-[#4C9675] border border-[#EADDE0] flex items-center justify-center group-hover:scale-110 transition">
              <Calendar size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-[#343039] mb-1">{todayAppointments.length}</div>
          <div className="flex items-center gap-1.5 text-xs text-[#777078]">
            <span>{pendingBillsCount} pending invoices</span>
          </div>
        </div>

      </div>

      {/* Grid Content: Recent Patients & Upcoming Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent Patients Table */}
        <div className="bg-white rounded-2xl border border-[#EADDE0] shadow-xs p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-[#343039]">Recent Patient Registrations</h3>
              <p className="text-xs text-[#777078]">Latest entries into the hospital database</p>
            </div>
            <button
              onClick={() => setActiveTab('patients')}
              className="text-xs font-semibold text-[#B87580] hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#EADDE0] text-[#777078] bg-[#FAF7F7]">
                  <th className="py-3 px-4 font-semibold rounded-l-lg">Patient Name</th>
                  <th className="py-3 px-4 font-semibold">Age / Gender</th>
                  <th className="py-3 px-4 font-semibold">Room / Ward</th>
                  <th className="py-3 px-4 font-semibold rounded-r-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EADDE0]/50">
                {patients.slice(0, 4).map((p) => (
                  <tr key={p.id} className="hover:bg-[#FAF7F7]/50 transition">
                    <td className="py-3.5 px-4 font-bold text-[#343039]">{p.fullName}</td>
                    <td className="py-3.5 px-4 text-[#777078]">{p.age} yrs / {p.gender}</td>
                    <td className="py-3.5 px-4 text-[#777078] font-mono">{p.roomNumber}</td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        p.status === 'Admitted' ? 'bg-[#F5E5E5] text-[#B87580]' :
                        p.status === 'Critical' ? 'bg-[#C65D68]/10 text-[#C65D68]' :
                        p.status === 'Discharged' ? 'bg-[#4C9675]/10 text-[#4C9675]' :
                        'bg-blue-50 text-blue-600'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-2xl border border-[#EADDE0] shadow-xs p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-[#343039]">Upcoming Appointments</h3>
              <p className="text-xs text-[#777078]">Today and scheduled consultations</p>
            </div>
            <button
              onClick={() => setActiveTab('appointments')}
              className="text-xs font-semibold text-[#B87580] hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="space-y-3">
            {appointments.map((apt) => (
              <div key={apt.id} className="p-3.5 bg-[#FAF7F7] rounded-xl border border-[#EADDE0] flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs text-[#343039]">{apt.patientName}</div>
                  <div className="text-[11px] text-[#777078] mt-0.5">Attending: <span className="text-[#B87580] font-medium">{apt.doctorName}</span></div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-[#343039] font-mono">{apt.appointmentTime}</div>
                  <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-medium ${
                    apt.status === 'Completed' ? 'bg-[#4C9675]/10 text-[#4C9675]' : 'bg-[#D49B52]/10 text-[#D49B52]'
                  }`}>
                    {apt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
