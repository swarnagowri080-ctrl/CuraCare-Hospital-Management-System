import React, { useState } from 'react';
import { Bill, Patient, BillItem } from '../types';
import { Receipt, Plus, Trash2, Printer, CheckCircle, Clock, X, DollarSign } from 'lucide-react';

interface BillingModuleProps {
  bills: Bill[];
  patients: Patient[];
  onAddBill: (bill: Bill) => void;
  onUpdateBillStatus: (id: string, status: 'Paid' | 'Pending' | 'Overdue') => void;
}

export const BillingModule: React.FC<BillingModuleProps> = ({
  bills,
  patients,
  onAddBill,
  onUpdateBillStatus
}) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Bill | null>(null);
  const [showPrintModal, setShowPrintModal] = useState(false);

  const [patientId, setPatientId] = useState(patients[0]?.id || '');
  const [dueDate, setDueDate] = useState(new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]);
  const [items, setItems] = useState<BillItem[]>([
    { id: '1', description: 'Consultation & Examination', category: 'Consultation', amount: 150, quantity: 1 },
    { id: '2', description: 'Standard Hospital Ward Room (1 Day)', category: 'Room', amount: 200, quantity: 1 }
  ]);

  const [newItemDesc, setNewItemDesc] = useState('');
  const [newItemCat, setNewItemCat] = useState<'Consultation' | 'Room' | 'Pharmacy' | 'Laboratory' | 'Surgery' | 'Other'>('Pharmacy');
  const [newItemAmt, setNewItemAmt] = useState(100);
  const [newItemQty, setNewItemQty] = useState(1);

  const handleAddItem = () => {
    if (!newItemDesc) return;
    setItems([...items, {
      id: Math.random().toString(),
      description: newItemDesc,
      category: newItemCat,
      amount: Number(newItemAmt),
      quantity: Number(newItemQty)
    }]);
    setNewItemDesc('');
  };

  const handleRemoveItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const subtotal = items.reduce((acc, curr) => acc + (curr.amount * curr.quantity), 0);
  const tax = subtotal * 0.05; // 5% tax
  const discount = 20;
  const total = subtotal + tax - discount;

  const handleCreateBill = (e: React.FormEvent) => {
    e.preventDefault();
    const pat = patients.find(p => p.id === patientId);
    if (!pat) return;

    const newBill: Bill = {
      id: `INV-2026-${Math.floor(100 + Math.random() * 900)}`,
      patientId: pat.id,
      patientName: pat.fullName,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: dueDate,
      items: items,
      subtotal: subtotal,
      tax: tax,
      discount: discount,
      total: total,
      status: 'Pending',
      paymentMethod: 'Insurance'
    };

    onAddBill(newBill);
    setShowModal(false);
  };

  return (
    <div className="p-8 space-y-6 bg-[#FAF7F7] min-h-[calc(100vh-4rem)]">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-[#EADDE0] shadow-xs">
        <div>
          <h2 className="text-xl font-bold text-[#343039]">Billing & Invoices</h2>
          <p className="text-xs text-[#777078]">Generate itemized hospital bills, record insurance claims, and print professional invoices.</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 bg-[#B87580] hover:bg-[#a66470] text-white font-semibold rounded-xl text-xs shadow transition flex items-center gap-2"
        >
          <Receipt size={16} />
          <span>Create New Invoice</span>
        </button>
      </div>

      {/* Bills Table */}
      <div className="bg-white rounded-2xl border border-[#EADDE0] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#FAF7F7] border-b border-[#EADDE0] text-[#777078]">
                <th className="py-3.5 px-6 font-semibold">Invoice ID</th>
                <th className="py-3.5 px-6 font-semibold">Patient Name</th>
                <th className="py-3.5 px-6 font-semibold">Issue Date</th>
                <th className="py-3.5 px-6 font-semibold">Due Date</th>
                <th className="py-3.5 px-6 font-semibold">Total Amount</th>
                <th className="py-3.5 px-6 font-semibold">Status</th>
                <th className="py-3.5 px-6 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EADDE0]/60">
              {bills.map((b) => (
                <tr key={b.id} className="hover:bg-[#FAF7F7]/50 transition">
                  <td className="py-4 px-6 font-mono font-bold text-[#B87580]">{b.id}</td>
                  <td className="py-4 px-6 font-bold text-[#343039]">{b.patientName}</td>
                  <td className="py-4 px-6 text-[#777078] font-mono">{b.issueDate}</td>
                  <td className="py-4 px-6 text-[#777078] font-mono">{b.dueDate}</td>
                  <td className="py-4 px-6 font-bold text-[#343039]">${b.total.toFixed(2)} USD</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                      b.status === 'Paid' ? 'bg-[#4C9675]/10 text-[#4C9675]' :
                      b.status === 'Pending' ? 'bg-[#D49B52]/10 text-[#D49B52]' :
                      'bg-[#C65D68]/10 text-[#C65D68]'
                    }`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    <button
                      onClick={() => {
                        setSelectedInvoice(b);
                        setShowPrintModal(true);
                      }}
                      title="View & Print Invoice"
                      className="p-1.5 bg-[#FAF7F7] border border-[#EADDE0] text-[#777078] hover:text-[#B87580] rounded-lg transition"
                    >
                      <Printer size={14} />
                    </button>
                    {b.status === 'Pending' && (
                      <button
                        onClick={() => onUpdateBillStatus(b.id, 'Paid')}
                        title="Mark as Paid"
                        className="p-1.5 bg-[#4C9675]/10 text-[#4C9675] hover:bg-[#4C9675]/20 rounded-lg transition"
                      >
                        <CheckCircle size={14} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Invoice Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-[#EADDE0] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-[#EADDE0] flex items-center justify-between bg-[#FAF7F7]">
              <h3 className="text-base font-bold text-[#343039]">Create Itemized Hospital Bill</h3>
              <button onClick={() => setShowModal(false)} className="text-[#777078] hover:text-[#343039]">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateBill} className="p-6 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Patient</label>
                  <select
                    value={patientId}
                    onChange={(e) => setPatientId(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                  >
                    {patients.map(p => (
                      <option key={p.id} value={p.id}>{p.fullName} ({p.id})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-1">Due Date</label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3.5 py-2 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                  />
                </div>
              </div>

              {/* Items Section */}
              <div className="border border-[#EADDE0] rounded-xl p-4 bg-[#FAF7F7]">
                <h4 className="font-bold text-xs text-[#343039] mb-3 uppercase tracking-wider">Itemized Charges</h4>
                
                <div className="space-y-2 mb-4">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center justify-between bg-white p-2.5 rounded-lg border border-[#EADDE0] text-xs">
                      <div>
                        <div className="font-bold text-[#343039]">{item.description}</div>
                        <div className="text-[10px] text-[#777078]">{item.category} • Qty: {item.quantity} × ${item.amount}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-[#B87580]">${(item.amount * item.quantity).toFixed(2)}</span>
                        <button type="button" onClick={() => handleRemoveItem(item.id)} className="text-[#C65D68] hover:underline">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Item Row */}
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-end pt-2 border-t border-[#EADDE0]">
                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      placeholder="Charge description"
                      value={newItemDesc}
                      onChange={(e) => setNewItemDesc(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                    />
                  </div>
                  <div>
                    <select
                      value={newItemCat}
                      onChange={(e) => setNewItemCat(e.target.value as any)}
                      className="w-full px-3 py-1.5 bg-white border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                    >
                      <option value="Pharmacy">Pharmacy</option>
                      <option value="Consultation">Consultation</option>
                      <option value="Room">Room</option>
                      <option value="Laboratory">Laboratory</option>
                      <option value="Surgery">Surgery</option>
                    </select>
                  </div>
                  <div>
                    <input
                      type="number"
                      placeholder="Amt"
                      value={newItemAmt}
                      onChange={(e) => setNewItemAmt(Number(e.target.value))}
                      className="w-full px-3 py-1.5 bg-white border border-[#EADDE0] rounded-lg text-xs text-[#343039]"
                    />
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={handleAddItem}
                      className="w-full py-1.5 bg-[#B87580] text-white rounded-lg text-xs font-semibold hover:bg-[#a66470]"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-[#FAF7F7] p-4 rounded-xl border border-[#EADDE0] space-y-1 text-xs">
                <div className="flex justify-between text-[#777078]">
                  <span>Subtotal:</span>
                  <span className="font-mono text-[#343039]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#777078]">
                  <span>Healthcare Tax (5%):</span>
                  <span className="font-mono text-[#343039]">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#777078]">
                  <span>Insurance Discount:</span>
                  <span className="font-mono text-[#4C9675]">-${discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#343039] pt-2 border-t border-[#EADDE0]">
                  <span>Total Payable:</span>
                  <span className="font-mono text-[#B87580]">${total.toFixed(2)} USD</span>
                </div>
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
                  Save & Issue Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Print / View Invoice Modal */}
      {showPrintModal && selectedInvoice && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-xl w-full border border-[#EADDE0] shadow-2xl overflow-hidden p-8 space-y-6">
            <div className="flex justify-between items-start border-b border-[#EADDE0] pb-4">
              <div>
                <h3 className="text-xl font-bold text-[#343039]">CuraCare Medical Center</h3>
                <p className="text-xs text-[#777078]">Official Hospital Tax Invoice & Statement</p>
              </div>
              <div className="text-right">
                <div className="font-mono font-bold text-sm text-[#B87580]">{selectedInvoice.id}</div>
                <div className="text-xs text-[#777078]">Date: {selectedInvoice.issueDate}</div>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-[#777078] uppercase mb-1">Billed To Patient:</div>
              <div className="text-sm font-bold text-[#343039]">{selectedInvoice.patientName}</div>
              <div className="text-xs text-[#777078]">Patient ID: {selectedInvoice.patientId}</div>
            </div>

            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#EADDE0] text-[#777078]">
                  <th className="py-2">Description</th>
                  <th className="py-2">Category</th>
                  <th className="py-2 text-center">Qty</th>
                  <th className="py-2 text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EADDE0]/50">
                {selectedInvoice.items.map(item => (
                  <tr key={item.id}>
                    <td className="py-2 font-medium text-[#343039]">{item.description}</td>
                    <td className="py-2 text-[#777078]">{item.category}</td>
                    <td className="py-2 text-center text-[#777078]">{item.quantity}</td>
                    <td className="py-2 text-right font-mono text-[#343039]">${(item.amount * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="border-t border-[#EADDE0] pt-4 space-y-1 text-xs">
              <div className="flex justify-between text-[#777078]">
                <span>Subtotal:</span>
                <span className="font-mono">${selectedInvoice.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#777078]">
                <span>Tax & Insurance adjustments:</span>
                <span className="font-mono">${(selectedInvoice.tax - selectedInvoice.discount).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-sm text-[#343039] pt-2 border-t border-[#EADDE0]">
                <span>Total Due:</span>
                <span className="font-mono text-[#B87580]">${selectedInvoice.total.toFixed(2)} USD</span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#EADDE0]">
              <button
                onClick={() => setShowPrintModal(false)}
                className="px-4 py-2 bg-white border border-[#EADDE0] text-[#777078] rounded-xl text-xs font-medium"
              >
                Close
              </button>
              <button
                onClick={() => {
                  window.print();
                }}
                className="px-5 py-2 bg-[#B87580] text-white rounded-xl text-xs font-semibold shadow flex items-center gap-2"
              >
                <Printer size={14} />
                <span>Print Invoice</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
