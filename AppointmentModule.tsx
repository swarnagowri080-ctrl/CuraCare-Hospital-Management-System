import React, { useState } from 'react';
import { Appointment, Patient, Doctor } from '../types';
import { Calendar, Plus, Trash2, CheckCircle, Clock, X, Search } from 'lucide-react';

interface AppointmentModuleProps {
  appointments: Appointment[];
  patients: Patient[];
  doctors: Doctor[];
  onAddAppointment: (appointment: Appointment) => void;
  onUpdateAppointmentStatus: (id: string, status: 'Scheduled' | 'Completed' | 'Cancelled') => void;
  onDeleteAppointment: (id: string) => void;
}

export const AppointmentModule: React.FC<AppointmentModuleProps> = ({
  appointments,
  patients,
  doctors,
  onAddAppointment,
  onUpdateAppointmentStatus,
  onDeleteAppointment
}) => {
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [formData, setFormData] = useState({
    patientId: patients[0]?.id || '',
    doctorId: doctors[0]?.id || '',
    appointmentDate: new Date().toISOString().split('T')[0],
    appointmentTime: '10:00 AM',
    reason: 'Routine Consultation'
  });

  const filteredAppointments = appointments.filter(a =>
    a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.reason.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pat = patients.find(p => p.id === formData.patientId);
    const doc = doctors.find(d => d.id === formData.doctorId);

    if (!pat || !doc) {
      alert("Please select a valid patient and doctor.");
      return;
    }

    const newApt: Appointment = {
      id: `APT-${Math.floor(100 + Math.random() * 900)}`,
      patientId: pat.id,
      patientName: pat.fullName,
      doctorId: doc.id,
      doctorName: doc.fullName,
      appointmentDate: formData.appointmentDate,
      appointmentTime: formData.appointmentTime,
      status: 'Scheduled',
      reason: formData.reason
    };

    onAddAppointment(newApt);
    setShowModal(false);
  };

  return (
    <div className="p-8 space-y-6 bg-[#FAF7F7] min-h-[calc(100vh-4rem)]">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-[#EADDE0] shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-[#343039]">Appointment Management</h2>
          <p className="text-xs text-[#777078]">Schedule consultations, assign attending physicians, and track patient visit statuses.</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-[#B87580] hover:bg-[#a66470] text-white font-semibold rounded-xl text-xs shadow transition flex items-center gap-2"
        >
          <Calendar size={16} />
          <span>Schedule New Appointment</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-xl border border-[#EADDE0]">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-[#777078]">
            <Search size={16} />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search appointments..."
            className="w-full pl-9 pr-4 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-[#EADDE0] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#FAF7F7] border-b border-[#EADDE0] text-[#777078]">
                <th className="py-3.5 px-6 font-semibold">Appointment ID</th>
                <th className="py-3.5 px-6 font-semibold">Patient Name</th>
                <th className="py-3.5 px-6 font-semibold">Attending Doctor</th>
                <th className="py-3.5 px-6 font-semibold">Date & Time</th>
                <th className="py-3.5 px-6 font-semibold">Reason / Purpose</th>
                <th className="py-3.5 px-6 font-semibold">Status</th>
                <th className="py-3.5 px-6 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EADDE0]/60">
              {filteredAppointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-[#FAF7F7]/50 transition">
                  <td className="py-4 px-6 font-mono font-bold text-[#B87580]">{apt.id}</td>
                  <td className="py-4 px-6 font-bold text-[#343039]">{apt.patientName}</td>
                  <td className="py-4 px-6 text-[#343039]">{apt.doctorName}</td>
                  <td className="py-4 px-6 text-[#777078] font-mono">{apt.appointmentDate} at {apt.appointmentTime}</td>
                  <td className="py-4 px-6 text-[#777078] max-w-xs truncate">{apt.reason}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                      apt.status === 'Completed' ? 'bg-[#4C9675]/10 text-[#4C9675]' :
                      apt.status === 'Scheduled' ? 'bg-[#F5E5E5] text-[#B87580]' :
                      'bg-[#C65D68]/10 text-[#C65D68]'
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    {apt.status === 'Scheduled' && (
                      <button
                        onClick={() => onUpdateAppointmentStatus(apt.id, 'Completed')}
                        title="Mark Completed"
                        className="p-1.5 bg-[#4C9675]/10 text-[#4C9675] hover:bg-[#4C9675]/20 rounded-lg transition"
                      >
                        <CheckCircle size={14} />
                      </button>
                    )}
                    <button
                      onClick={() => {
                        if (confirm(`Delete appointment ${apt.id}?`)) onDeleteAppointment(apt.id);
                      }}
                      title="Cancel / Delete"
                      className="p-1.5 bg-[#FAF7F7] border border-[#EADDE0] text-[#777078] hover:text-[#C65D68] rounded-lg transition"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-[#EADDE0] shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#EADDE0] flex items-center justify-between bg-[#FAF7F7]">
              <h3 className="text-base font-bold text-[#343039]">Schedule Patient Appointment</h3>
              <button onClick={() => setShowModal(false)} className="text-[#777078] hover:text-[#343039]">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Select Patient</label>
                <select
                  value={formData.patientId}
                  onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.fullName} ({p.id})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Select Attending Doctor</label>
                <select
                  value={formData.doctorId}
                  onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                  className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                >
                  {doctors.map(d => (
                    <option key={d.id} value={d.id}>{d.fullName} - {d.specialization}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={formData.appointmentDate}
                    onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Time Slot</label>
                  <select
                    value={formData.appointmentTime}
                    onChange={(e) => setFormData({ ...formData, appointmentTime: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                  >
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:30 AM">10:30 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="02:15 PM">02:15 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Reason / Purpose of Consultation</label>
                <input
                  type="text"
                  required
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  placeholder="e.g. Post-operative checkup"
                  className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                />
              </div>

              <div className="pt-4 border-t border-[#EADDE0] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-white border border-[#EADDE0] text-[#777078] rounded-xl text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#B87580] hover:bg-[#a66470] text-white rounded-xl text-xs font-semibold shadow"
                >
                  Confirm Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
