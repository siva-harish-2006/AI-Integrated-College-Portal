import { useState } from 'react';
import {
  CreditCard,
  CheckCircle2,
  Clock,
  Download,
  Receipt,
  Printer,
  Shield,
  X,
  AlertCircle,
  QrCode
} from 'lucide-react';
import { FeeItem, StudentProfile } from '../types';
import { UniversityLogo } from './UniversityLogo';

interface FeePortalViewProps {
  initialFees: FeeItem[];
  student: StudentProfile;
}

export function FeePortalView({ initialFees, student }: FeePortalViewProps) {
  const [fees, setFees] = useState<FeeItem[]>(initialFees);
  const [selectedFeeToPay, setSelectedFeeToPay] = useState<FeeItem | null>(null);
  const [paymentMode, setPaymentMode] = useState<'upi' | 'netbanking' | 'card'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeReceipt, setActiveReceipt] = useState<FeeItem | null>(null);
  const [upiId, setUpiId] = useState('brightson@okaxis');
  const [selectedBank, setSelectedBank] = useState('State Bank of India');
  const [cardNumber, setCardNumber] = useState('4532 8920 1092 8492');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('742');
  const [paymentError, setPaymentError] = useState('');

  // Calculations
  const pendingTotal = fees.filter((f) => f.status === 'Pending').reduce((sum, f) => sum + f.amount, 0);
  const paidTotal = fees.filter((f) => f.status === 'Paid').reduce((sum, f) => sum + f.amount, 0);

  const handleSimulatePayment = () => {
    if (!selectedFeeToPay) return;
    setPaymentError('');

    if (paymentMode === 'upi') {
      if (!upiId.trim() || !upiId.includes('@')) {
        setPaymentError('Please enter a valid UPI ID (e.g. username@bank).');
        return;
      }
    } else if (paymentMode === 'card') {
      const cleanNum = cardNumber.replace(/\s+/g, '');
      if (cleanNum.length < 15) {
        setPaymentError('Please enter a valid 16-digit Debit / ATM Card number.');
        return;
      }
      if (!cardExpiry.trim() || !cardExpiry.includes('/')) {
        setPaymentError('Please enter valid MM/YY expiry date.');
        return;
      }
      if (cardCvv.trim().length < 3) {
        setPaymentError('Please enter valid 3-digit CVV.');
        return;
      }
    }

    setIsProcessing(true);

    setTimeout(() => {
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-GB').replace(/\//g, '-');
      const randomRef = 'KARE/' + now.getFullYear() + '/PAY/' + Math.floor(10000 + Math.random() * 90000);

      const modeString =
        paymentMode === 'upi'
          ? `UPI (${upiId}) - Ref: ${Math.floor(1000000000 + Math.random() * 9000000000)}`
          : paymentMode === 'netbanking'
          ? `NetBanking (${selectedBank}) - Ref: ${Math.floor(1000000000 + Math.random() * 9000000000)}`
          : `Debit Card (Ending ${cardNumber.slice(-4)}) - Auth: ${Math.floor(100000 + Math.random() * 900000)}`;

      setFees((prev) =>
        prev.map((f) =>
          f.id === selectedFeeToPay.id
            ? {
                ...f,
                status: 'Paid',
                paidDate: dateStr,
                receiptNo: randomRef,
                mode: modeString
              }
            : f
        )
      );

      setIsProcessing(false);
      setSelectedFeeToPay(null);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-rose-800 text-xs font-bold tracking-wider uppercase mb-1">
              <CreditCard className="w-4 h-4" />
              <span>KARE Finance & Accounts Office</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 font-cinzel">
              Online Fee Portal & Payment Receipts
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Official university payment gateway for Tuition Fees, Examination Fees, Hostel & Mess Charges, and Value-Added Certification courses. Instant e-receipt generated upon payment.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 px-4 py-3 rounded-xl shrink-0">
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Outstanding Dues</div>
              <div className={`text-2xl font-bold font-mono ${pendingTotal > 0 ? 'text-amber-700' : 'text-emerald-700'}`}>
                ₹{pendingTotal.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200"></div>
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Total Settled</div>
              <div className="text-sm font-bold font-mono text-slate-800">
                ₹{paidTotal.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </div>

        {/* Security Assurance */}
        <div className="mt-4 flex items-center gap-2 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200/80">
          <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>256-Bit SSL Encrypted Payment Gateway. Supports UPI (Google Pay, PhonePe), SBI Multi Option Payment System (MOPS), and major cards.</span>
        </div>
      </div>

      {/* Fee Ledger Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">Semester Fee Demand Register</h3>
          <span className="text-xs text-slate-500 font-mono">Academic Year 2026-27</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse font-sans">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200 text-[10px] uppercase font-mono tracking-wider">
                <th className="py-3 px-4">Fee Description</th>
                <th className="py-3 px-3 text-right">Amount (₹)</th>
                <th className="py-3 px-3 text-center">Due Date</th>
                <th className="py-3 px-3 text-center">Status</th>
                <th className="py-3 px-4 text-center">Action / Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {fees.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">{item.title}</div>
                    <div className="text-[11px] font-mono text-slate-400">ID: {item.id}</div>
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-slate-900 text-sm">
                    ₹{item.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 px-3 text-center font-mono text-slate-600">{item.dueDate}</td>
                  <td className="py-3 px-3 text-center">
                    {item.status === 'Paid' ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Paid</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                        <Clock className="w-3 h-3 text-amber-600" />
                        <span>Pending</span>
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {item.status === 'Paid' ? (
                      <button
                        onClick={() => setActiveReceipt(item)}
                        className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Receipt className="w-3.5 h-3.5 text-rose-800" />
                        <span>View Receipt</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => setSelectedFeeToPay(item)}
                        className="px-4 py-1.5 bg-rose-900 hover:bg-rose-950 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                      >
                        <CreditCard className="w-3.5 h-3.5 text-amber-300" />
                        <span>Pay Online</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Online Payment Modal Simulator */}
      {selectedFeeToPay && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-rose-800" />
                <h3 className="text-sm font-bold text-slate-900">KARE Payment Gateway</h3>
              </div>
              <button
                onClick={() => setSelectedFeeToPay(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
              <div className="text-slate-500">Paying for:</div>
              <div className="font-bold text-slate-900">{selectedFeeToPay.title}</div>
              <div className="text-lg font-bold font-mono text-rose-900 pt-1">
                Total Payable: ₹{selectedFeeToPay.amount.toLocaleString('en-IN')}
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700">Payment Method:</label>
              <select
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value as 'upi' | 'netbanking' | 'card')}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg font-sans focus:border-rose-900 outline-none cursor-pointer"
              >
                <option value="upi">UPI</option>
                <option value="netbanking">Net Banking</option>
                <option value="card">Debit Card</option>
              </select>
            </div>

            {paymentError && (
              <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{paymentError}</span>
              </div>
            )}

            {paymentMode === 'upi' && (
              <div className="space-y-1.5 pt-1">
                <label className="text-xs text-slate-600">Enter Virtual Payment Address (VPA / UPI ID):</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => {
                    setUpiId(e.target.value);
                    if (paymentError) setPaymentError('');
                  }}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg font-mono focus:border-rose-900 outline-none"
                  placeholder="username@okhdfcbank"
                />
              </div>
            )}

            {paymentMode === 'netbanking' && (
              <div className="space-y-1.5 pt-1">
                <label className="text-xs text-slate-600">Select NetBanking Partner Bank:</label>
                <select
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg font-sans focus:border-rose-900 outline-none"
                >
                  <option value="State Bank of India">State Bank of India (SBI)</option>
                  <option value="HDFC Bank">HDFC Bank</option>
                  <option value="ICICI Bank">ICICI Bank</option>
                  <option value="Axis Bank">Axis Bank</option>
                  <option value="Indian Bank">Indian Bank</option>
                  <option value="Canara Bank">Canara Bank</option>
                </select>
              </div>
            )}

            {paymentMode === 'card' && (
              <div className="space-y-2 pt-1">
                <div>
                  <label className="text-xs text-slate-600">Debit / ATM Card Number:</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => {
                      setCardNumber(e.target.value);
                      if (paymentError) setPaymentError('');
                    }}
                    className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg font-mono focus:border-rose-900 outline-none"
                    placeholder="4532 0000 0000 0000"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] text-slate-600">Expiry (MM/YY):</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => {
                        setCardExpiry(e.target.value);
                        if (paymentError) setPaymentError('');
                      }}
                      className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg font-mono focus:border-rose-900 outline-none"
                      placeholder="12/28"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-600">CVV:</label>
                    <input
                      type="password"
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) => {
                        setCardCvv(e.target.value);
                        if (paymentError) setPaymentError('');
                      }}
                      className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg font-mono focus:border-rose-900 outline-none"
                      placeholder="•••"
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={handleSimulatePayment}
              disabled={isProcessing}
              className="w-full py-2.5 bg-rose-900 hover:bg-rose-950 text-white font-bold text-xs rounded-xl shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <span>Authorizing with Bank...</span>
              ) : (
                <span>CONFIRM & PAY ₹{selectedFeeToPay.amount.toLocaleString('en-IN')}</span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Official Printable Receipt Modal */}
      {activeReceipt && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-semibold text-slate-500">Official Electronic Receipt</span>
              <button
                onClick={() => setActiveReceipt(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="border border-slate-300 p-6 rounded-xl bg-white space-y-4 text-xs font-mono">
              <div className="text-center border-b border-slate-200 pb-3 font-sans">
                <div className="font-bold text-rose-950 text-sm font-cinzel">KALASALINGAM ACADEMY OF RESEARCH AND EDUCATION</div>
                <div className="text-[10px] text-slate-500">Deemed to be University · Anand Nagar, Krishnankoil</div>
                <div className="text-xs font-bold text-slate-800 mt-1">FEE PAYMENT ACKNOWLEDGEMENT RECEIPT</div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Receipt Number:</span>
                  <span className="font-bold text-slate-900">{activeReceipt.receiptNo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Student Name:</span>
                  <span className="font-bold text-slate-900">{student.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Register Number:</span>
                  <span className="font-bold text-rose-900">{student.registerNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment Date:</span>
                  <span>{activeReceipt.paidDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Transaction Mode:</span>
                  <span className="text-[11px] truncate max-w-[200px]">{activeReceipt.mode}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2 font-bold text-sm text-slate-900">
                  <span>Amount Paid:</span>
                  <span className="text-rose-900">₹{activeReceipt.amount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 text-center text-[10px] text-slate-400 font-sans">
                This is a computer generated receipt from KARE SIS. No physical signature required.
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-1.5 bg-rose-900 text-white font-semibold text-xs rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Receipt</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
