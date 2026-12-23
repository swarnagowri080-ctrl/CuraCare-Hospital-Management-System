import React, { useState } from 'react';
import { Patient, Doctor } from '../types';
import { Search, Plus, Trash2, Edit2, Eye, X, Filter, UserPlus } from 'lucide-react';

interface PatientModuleProps {
  patients: Patient[];
  doctors: Doctor[];
  onAddPatient: (patient: Patient) => void;
  onUpdatePatient: (patient: Patient) => void;
  onDeletePatient: (id: string) => void;
}

export const PatientModule: React.FC<PatientModuleProps> = ({
  patients,
  doctors,
  onAddPatient,
  onUpdatePatient,
  onDeletePatient
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Form State
  const [formData, setFormData] = useState<Partial<Patient>>({
    fullName: '',
    age: 30,
    gender: 'Male',
    contactNumber: '',
    bloodGroup: 'O+',
    address: '',
    roomNumber: 'Ward 1, Bed 01',
    admissionDate: new Date().toISOString().split('T')[0],
    status: 'Admitted',
    assignedDoctorId: doctors[0]?.id || 'DOC-101',
    assignedDoctorName: doctors[0]?.fullName || 'Dr. Robert Chen',
    medicalHistory: ''
  });

  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.contactNumber.includes(searchQuery);
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const doc = doctors.find(d => d.id === formData.assignedDoctorId);

    if (isEditing && selectedPatient) {
      onUpdatePatient({
        ...selectedPatient,
        ...formData,
        assignedDoctorName: doc ? doc.fullName : selectedPatient.assignedDoctorName
      } as Patient);
    } else {
      const newPatient: Patient = {
        id: `PAT-${Math.floor(100 + Math.random() * 900)}`,
        fullName: formData.fullName || 'Unnamed Patient',
        age: Number(formData.age) || 30,
        gender: formData.gender as 'Male' | 'Female' | 'Other',
        contactNumber: formData.contactNumber || '+1 (555) 000-0000',
        bloodGroup: formData.bloodGroup || 'O+',
        address: formData.address || 'Standard Address',
        roomNumber: formData.roomNumber || 'Ward 1, Bed 01',
        admissionDate: formData.admissionDate || new Date().toISOString().split('T')[0],
        status: (formData.status as any) || 'Admitted',
        assignedDoctorId: formData.assignedDoctorId || 'DOC-101',
        assignedDoctorName: doc ? doc.fullName : 'Dr. Robert Chen',
        medicalHistory: formData.medicalHistory || 'No prior history recorded.'
      };
      onAddPatient(newPatient);
    }

    setShowAddModal(false);
    setIsEditing(false);
    setSelectedPatient(null);
  };

  const handleEditClick = (p: Patient) => {
    setSelectedPatient(p);
    setFormData(p);
    setIsEditing(true);
    setShowAddModal(true);
  };

  const handleAddNewClick = () => {
    setSelectedPatient(null);
    setFormData({
      fullName: '',
      age: 30,
      gender: 'Male',
      contactNumber: '+1 (555) ',
      bloodGroup: 'O+',
      address: '',
      roomNumber: 'Ward 2, Bed 04',
      admissionDate: new Date().toISOString().split('T')[0],
      status: 'Admitted',
      assignedDoctorId: doctors[0]?.id || 'DOC-101',
      medicalHistory: ''
    });
    setIsEditing(false);
    setShowAddModal(true);
  };

  return (
    <div className="p-8 space-y-6 bg-[#FAF7F7] min-h-[calc(100vh-4rem)]">
      
      {/* Header Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-[#EADDE0] shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-[#343039]">Patient Management</h2>
          <p className="text-xs text-[#777078]">Register, update, and manage patient admissions and medical profiles.</p>
        </div>

        <button
          onClick={handleAddNewClick}
          className="px-4 py-2.5 bg-[#B87580] hover:bg-[#a66470] text-white font-semibold rounded-xl text-xs shadow transition flex items-center gap-2"
        >
          <UserPlus size={16} />
          <span>Register New Patient</span>
        </button>
      </div>

      {/* Filters and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#EADDE0] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-[#777078]">
            <Search size={16} />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, ID or contact..."
            className="w-full pl-9 pr-4 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter size={16} className="text-[#777078]" />
          <span className="text-xs font-semibold text-[#777078]">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
          >
            <option value="All">All Statuses</option>
            <option value="Admitted">Admitted</option>
            <option value="Critical">Critical</option>
            <option value="Outpatient">Outpatient</option>
            <option value="Discharged">Discharged</option>
          </select>
        </div>
      </div>

      {/* Patients Data Table */}
      <div className="bg-white rounded-2xl border border-[#EADDE0] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#FAF7F7] border-b border-[#EADDE0] text-[#777078]">
                <th className="py-3.5 px-6 font-semibold">ID</th>
                <th className="py-3.5 px-6 font-semibold">Patient Name</th>
                <th className="py-3.5 px-6 font-semibold">Age / Gender</th>
                <th className="py-3.5 px-6 font-semibold">Contact</th>
                <th className="py-3.5 px-6 font-semibold">Blood Group</th>
                <th className="py-3.5 px-6 font-semibold">Assigned Doctor</th>
                <th className="py-3.5 px-6 font-semibold">Room</th>
                <th className="py-3.5 px-6 font-semibold">Status</th>
                <th className="py-3.5 px-6 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EADDE0]/60">
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-[#777078]">
                    No patients match your search criteria.
                  </td>
                </tr>
              ) : (
                filteredPatients.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FAF7F7]/50 transition">
                    <td className="py-4 px-6 font-mono font-bold text-[#B87580]">{p.id}</td>
                    <td className="py-4 px-6 font-bold text-[#343039]">{p.fullName}</td>
                    <td className="py-4 px-6 text-[#777078]">{p.age} yrs, {p.gender}</td>
                    <td className="py-4 px-6 text-[#777078] font-mono">{p.contactNumber}</td>
                    <td className="py-4 px-6 font-semibold text-[#343039]">{p.bloodGroup}</td>
                    <td className="py-4 px-6 text-[#343039]">{p.assignedDoctorName}</td>
                    <td className="py-4 px-6 text-[#777078] font-mono">{p.roomNumber}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        p.status === 'Admitted' ? 'bg-[#F5E5E5] text-[#B87580]' :
                        p.status === 'Critical' ? 'bg-[#C65D68]/10 text-[#C65D68]' :
                        p.status === 'Discharged' ? 'bg-[#4C9675]/10 text-[#4C9675]' :
                        'bg-blue-50 text-blue-600'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => handleEditClick(p)}
                        title="Edit Patient"
                        className="p-1.5 bg-[#FAF7F7] border border-[#EADDE0] text-[#777078] hover:text-[#B87580] rounded-lg transition"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete patient ${p.fullName}?`)) {
                            onDeletePatient(p.id);
                          }
                        }}
                        title="Delete Patient"
                        className="p-1.5 bg-[#FAF7F7] border border-[#EADDE0] text-[#777078] hover:text-[#C65D68] rounded-lg transition"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-[#EADDE0] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            <div className="px-6 py-4 border-b border-[#EADDE0] flex items-center justify-between bg-[#FAF7F7]">
              <h3 className="text-base font-bold text-[#343039]">
                {isEditing ? 'Edit Patient Record' : 'Register New Hospital Patient'}
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-1 text-[#777078] hover:text-[#343039] rounded-lg"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="p-6 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Arthur Pendelton"
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Contact Number</label>
                  <input
                    type="text"
                    required
                    value={formData.contactNumber}
                    onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Age</label>
                  <input
                    type="number"
                    required
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Blood Group</label>
                  <select
                    value={formData.bloodGroup}
                    onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
                  >
                    <option value="Admitted">Admitted</option>
                    <option value="Critical">Critical</option>
                    <option value="Outpatient">Outpatient</option>
                    <option value="Discharged">Discharged</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Assigned Doctor</label>
                  <select
                    value={formData.assignedDoctorId}
                    onChange={(e) => setFormData({ ...formData, assignedDoctorId: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
                  >
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>{d.fullName} ({d.specialization})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Room / Ward</label>
                  <input
                    type="text"
                    value={formData.roomNumber}
                    onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                    placeholder="e.g. Ward 3, Bed 12"
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Home Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Street address, City"
                  className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Medical History & Allergies</label>
                <textarea
                  rows={3}
                  value={formData.medicalHistory}
                  onChange={(e) => setFormData({ ...formData, medicalHistory: e.target.value })}
                  placeholder="Prior conditions, chronic illnesses, drug allergies..."
                  className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
                />
              </div>

              <div className="pt-4 border-t border-[#EADDE0] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-white border border-[#EADDE0] text-[#777078] hover:text-[#343039] rounded-xl text-xs font-medium transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#B87580] hover:bg-[#a66470] text-white rounded-xl text-xs font-semibold shadow transition"
                >
                  {isEditing ? 'Save Changes' : 'Confirm Registration'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
