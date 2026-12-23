import React, { useState } from 'react';
import { MedicalRecord, Patient, Doctor } from '../types';
import { FileText, Plus, Search, HeartPulse, Stethoscope, Calendar, X } from 'lucide-react';

interface RecordsModuleProps {
  records: MedicalRecord[];
  patients: Patient[];
  doctors: Doctor[];
  onAddRecord: (record: MedicalRecord) => void;
}

export const RecordsModule: React.FC<RecordsModuleProps> = ({
  records,
  patients,
  doctors,
  onAddRecord
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    patientId: patients[0]?.id || '',
    doctorId: doctors[0]?.id || '',
    diagnosis: '',
    prescription: '',
    bp: '120/80 mmHg',
    temperature: '98.6 °F',
    pulse: '72 bpm',
    weight: '70 kg',
    notes: ''
  });

  const filteredRecords = records.filter(r =>
    r.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.diagnosis.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.doctorName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pat = patients.find(p => p.id === formData.patientId);
    const doc = doctors.find(d => d.id === formData.doctorId);
    if (!pat || !doc) return;

    const newRec: MedicalRecord = {
      id: `REC-${Math.floor(300 + Math.random() * 900)}`,
      patientId: pat.id,
      patientName: pat.fullName,
      doctorId: doc.id,
      doctorName: doc.fullName,
      visitDate: new Date().toISOString().split('T')[0],
      diagnosis: formData.diagnosis,
      prescription: formData.prescription,
      vitalSigns: {
        bp: formData.bp,
        temperature: formData.temperature,
        pulse: formData.pulse,
        weight: formData.weight
      },
      notes: formData.notes
    };

    onAddRecord(newRec);
    setShowModal(false);
  };

  return (
    <div className="p-8 space-y-6 bg-[#FAF7F7] min-h-[calc(100vh-4rem)]">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-[#EADDE0] shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-[#343039]">Patient Medical Records & Clinical Notes</h2>
          <p className="text-xs text-[#777078]">Comprehensive electronic health records, vital signs monitoring, and attending physician prescriptions.</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-[#B87580] hover:bg-[#a66470] text-white font-semibold rounded-xl text-xs shadow transition flex items-center gap-2"
        >
          <FileText size={16} />
          <span>Add Clinical Record</span>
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
            placeholder="Search records by diagnosis, patient..."
            className="w-full pl-9 pr-4 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
          />
        </div>
      </div>

      {/* Records Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredRecords.map((rec) => (
          <div key={rec.id} className="bg-white rounded-2xl border border-[#EADDE0] shadow-xs p-6 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono font-bold text-[#B87580]">{rec.id}</span>
                <h3 className="text-base font-bold text-[#343039]">{rec.patientName}</h3>
                <div className="text-xs text-[#777078]">Attending: <strong className="text-[#343039]">{rec.doctorName}</strong></div>
              </div>
              <div className="text-right text-xs font-mono text-[#777078]">
                <Calendar size={14} className="inline mr-1 text-[#B87580]" />
                {rec.visitDate}
              </div>
            </div>

            <div className="bg-[#FAF7F7] p-3.5 rounded-xl border border-[#EADDE0] space-y-1">
              <div className="text-xs font-bold text-[#343039]">Diagnosis:</div>
              <div className="text-xs text-[#B87580] font-semibold">{rec.diagnosis}</div>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="bg-[#FAF7F7] p-2 rounded-lg border border-[#EADDE0]">
                <div className="text-[10px] text-[#777078]">BP</div>
                <div className="font-bold text-[#343039]">{rec.vitalSigns.bp}</div>
              </div>
              <div className="bg-[#FAF7F7] p-2 rounded-lg border border-[#EADDE0]">
                <div className="text-[10px] text-[#777078]">Temp</div>
                <div className="font-bold text-[#343039]">{rec.vitalSigns.temperature}</div>
              </div>
              <div className="bg-[#FAF7F7] p-2 rounded-lg border border-[#EADDE0]">
                <div className="text-[10px] text-[#777078]">Pulse</div>
                <div className="font-bold text-[#343039]">{rec.vitalSigns.pulse}</div>
              </div>
              <div className="bg-[#FAF7F7] p-2 rounded-lg border border-[#EADDE0]">
                <div className="text-[10px] text-[#777078]">Weight</div>
                <div className="font-bold text-[#343039]">{rec.vitalSigns.weight}</div>
              </div>
            </div>

            <div className="text-xs space-y-1 pt-2 border-t border-[#EADDE0]">
              <div className="font-semibold text-[#343039]">Prescription:</div>
              <div className="text-[#777078] bg-white p-2 rounded border border-[#EADDE0] font-mono">{rec.prescription}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-[#EADDE0] shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#EADDE0] flex items-center justify-between bg-[#FAF7F7]">
              <h3 className="text-base font-bold text-[#343039]">Add Clinical Record</h3>
              <button onClick={() => setShowModal(false)} className="text-[#777078] hover:text-[#343039]">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase mb-1">Patient</label>
                  <select
                    value={formData.patientId}
                    onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs"
                  >
                    {patients.map(p => (
                      <option key={p.id} value={p.id}>{p.fullName}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase mb-1">Attending Doctor</label>
                  <select
                    value={formData.doctorId}
                    onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs"
                  >
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>{d.fullName}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#343039] uppercase mb-1">Diagnosis Summary</label>
                <input
                  type="text"
                  required
                  value={formData.diagnosis}
                  onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                  placeholder="e.g. Acute Bronchitis"
                  className="w-full px-3 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="block text-[10px] font-semibold text-[#777078] uppercase mb-1">BP</label>
                  <input
                    type="text"
                    value={formData.bp}
                    onChange={(e) => setFormData({ ...formData, bp: e.target.value })}
                    className="w-full px-2 py-1.5 bg-[#FAF7F7] border border-[#EADDE0] rounded text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-[#777078] uppercase mb-1">Temp</label>
                  <input
                    type="text"
                    value={formData.temperature}
                    onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                    className="w-full px-2 py-1.5 bg-[#FAF7F7] border border-[#EADDE0] rounded text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-[#777078] uppercase mb-1">Pulse</label>
                  <input
                    type="text"
                    value={formData.pulse}
                    onChange={(e) => setFormData({ ...formData, pulse: e.target.value })}
                    className="w-full px-2 py-1.5 bg-[#FAF7F7] border border-[#EADDE0] rounded text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-[#777078] uppercase mb-1">Weight</label>
                  <input
                    type="text"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    className="w-full px-2 py-1.5 bg-[#FAF7F7] border border-[#EADDE0] rounded text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#343039] uppercase mb-1">Prescription & Medication</label>
                <textarea
                  rows={2}
                  value={formData.prescription}
                  onChange={(e) => setFormData({ ...formData, prescription: e.target.value })}
                  placeholder="Medications, dosage..."
                  className="w-full px-3 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs"
                />
              </div>

              <div className="pt-4 border-t border-[#EADDE0] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-white border border-[#EADDE0] text-[#777078] rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#B87580] text-white rounded-xl text-xs font-semibold shadow"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
