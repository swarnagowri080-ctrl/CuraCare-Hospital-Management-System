import React, { useState } from 'react';
import { Doctor } from '../types';
import { Search, Plus, Trash2, Edit2, Stethoscope, Phone, Mail, Clock, DollarSign, X } from 'lucide-react';

interface DoctorModuleProps {
  doctors: Doctor[];
  onAddDoctor: (doctor: Doctor) => void;
  onUpdateDoctor: (doctor: Doctor) => void;
  onDeleteDoctor: (id: string) => void;
}

export const DoctorModule: React.FC<DoctorModuleProps> = ({
  doctors,
  onAddDoctor,
  onUpdateDoctor,
  onDeleteDoctor
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const [formData, setFormData] = useState<Partial<Doctor>>({
    fullName: '',
    specialization: '',
    department: 'Cardiology',
    contactNumber: '+1 (555) ',
    email: '',
    availability: 'Mon - Fri, 09:00 - 16:00',
    status: 'Available',
    consultationFee: 150
  });

  const filteredDoctors = doctors.filter(d => 
    d.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing && selectedDoctor) {
      onUpdateDoctor({
        ...selectedDoctor,
        ...formData
      } as Doctor);
    } else {
      const newDoc: Doctor = {
        id: `DOC-${Math.floor(100 + Math.random() * 900)}`,
        fullName: formData.fullName || 'Dr. New Specialist',
        specialization: formData.specialization || 'General Practitioner',
        department: formData.department || 'Internal Medicine',
        contactNumber: formData.contactNumber || '+1 (555) 000-0000',
        email: formData.email || 'doctor@aegiscare.hospital',
        availability: formData.availability || 'Mon - Fri, 09:00 - 17:00',
        status: (formData.status as any) || 'Available',
        consultationFee: Number(formData.consultationFee) || 150
      };
      onAddDoctor(newDoc);
    }
    setShowModal(false);
    setIsEditing(false);
    setSelectedDoctor(null);
  };

  const handleEdit = (doc: Doctor) => {
    setSelectedDoctor(doc);
    setFormData(doc);
    setIsEditing(true);
    setShowModal(true);
  };

  return (
    <div className="p-8 space-y-6 bg-[#FAF7F7] min-h-[calc(100vh-4rem)]">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-[#EADDE0] shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-[#343039]">Doctor Directory & Staff Management</h2>
          <p className="text-xs text-[#777078]">View attending physicians, specialist departments, schedules, and consultation fees.</p>
        </div>

        <button
          onClick={() => {
            setSelectedDoctor(null);
            setFormData({
              fullName: '',
              specialization: '',
              department: 'Cardiology',
              contactNumber: '+1 (555) ',
              email: '',
              availability: 'Mon - Fri, 09:00 - 16:00',
              status: 'Available',
              consultationFee: 150
            });
            setIsEditing(false);
            setShowModal(true);
          }}
          className="px-4 py-2.5 bg-[#B87580] hover:bg-[#a66470] text-white font-semibold rounded-xl text-xs shadow transition flex items-center gap-2"
        >
          <Plus size={16} />
          <span>Add New Specialist</span>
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
            placeholder="Search by doctor name, specialty..."
            className="w-full pl-9 pr-4 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039] focus:outline-none focus:border-[#B87580]"
          />
        </div>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doc) => (
          <div key={doc.id} className="bg-white rounded-2xl border border-[#EADDE0] shadow-xs p-6 flex flex-col justify-between hover:shadow-md transition">
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs font-mono font-bold text-[#B87580] mb-1">{doc.id}</div>
                  <h3 className="text-base font-bold text-[#343039]">{doc.fullName}</h3>
                  <div className="text-xs font-semibold text-[#777078]">{doc.specialization}</div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                  doc.status === 'Available' ? 'bg-[#4C9675]/10 text-[#4C9675]' :
                  doc.status === 'In Surgery' ? 'bg-[#D49B52]/10 text-[#D49B52]' :
                  'bg-[#C65D68]/10 text-[#C65D68]'
                }`}>
                  {doc.status}
                </span>
              </div>

              <div className="space-y-2 text-xs text-[#777078] py-3 border-t border-b border-[#EADDE0]/60 my-3">
                <div className="flex items-center gap-2">
                  <Stethoscope size={14} className="text-[#B87580]" />
                  <span>Dept: <strong className="text-[#343039]">{doc.department}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-[#B87580]" />
                  <span className="font-mono">{doc.contactNumber}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={14} className="text-[#B87580]" />
                  <span className="truncate">{doc.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-[#B87580]" />
                  <span>{doc.availability}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign size={14} className="text-[#B87580]" />
                  <span>Fee: <strong className="text-[#343039]">${doc.consultationFee} USD</strong></span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => handleEdit(doc)}
                className="px-3 py-1.5 bg-[#FAF7F7] border border-[#EADDE0] hover:border-[#B87580] text-[#777078] hover:text-[#B87580] rounded-lg text-xs font-medium transition flex items-center gap-1.5"
              >
                <Edit2 size={12} />
                <span>Edit</span>
              </button>
              <button
                onClick={() => {
                  if (confirm(`Remove doctor ${doc.fullName}?`)) onDeleteDoctor(doc.id);
                }}
                className="px-3 py-1.5 bg-[#FAF7F7] border border-[#EADDE0] hover:border-[#C65D68] text-[#777078] hover:text-[#C65D68] rounded-lg text-xs font-medium transition flex items-center gap-1.5"
              >
                <Trash2 size={12} />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Add/Edit */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-[#EADDE0] shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#EADDE0] flex items-center justify-between bg-[#FAF7F7]">
              <h3 className="text-base font-bold text-[#343039]">
                {isEditing ? 'Edit Doctor Details' : 'Add New Medical Specialist'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-[#777078] hover:text-[#343039]">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Full Name with Title</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Dr. Jane Doe"
                  className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Specialization</label>
                  <input
                    type="text"
                    required
                    value={formData.specialization}
                    onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                    placeholder="e.g. Cardiologist"
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Department</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                  >
                    <option value="Cardiology">Cardiology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Internal Medicine">Internal Medicine</option>
                    <option value="Surgery">Surgery</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Contact Number</label>
                  <input
                    type="text"
                    required
                    value={formData.contactNumber}
                    onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Consultation Fee ($)</label>
                  <input
                    type="number"
                    required
                    value={formData.consultationFee}
                    onChange={(e) => setFormData({ ...formData, consultationFee: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                  >
                    <option value="Available">Available</option>
                    <option value="In Surgery">In Surgery</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Availability Schedule</label>
                <input
                  type="text"
                  value={formData.availability}
                  onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                  placeholder="Mon - Fri, 09:00 - 16:00"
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
                  {isEditing ? 'Save Changes' : 'Add Doctor'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
