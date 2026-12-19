import { useState, useEffect } from 'react';
import {
  Bus,
  Plus,
  QrCode,
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  FileText,
  Phone,
  Printer,
  X,
  Search,
  Check,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { StudentProfile } from '../types';

interface TransportBooking {
  id: string;
  routeNumber: number;
  routeName: string;
  boardingPoint: string;
  passType: 'Semester Pass' | 'Annual Pass' | 'Monthly Pass' | 'Exam Shuttle';
  departureTime: string;
  returnTime: string;
  feeAmount: number;
  feeStatus: 'Paid' | 'Pending Payment';
  passStatus: 'Active' | 'Approved' | 'Processing';
  validUntil: string;
  bookingDate: string;
  seatPreference: string;
}

interface BusRouteInfo {
  routeNumber: number;
  name: string;
  stops: string[];
  departureTime: string;
  returnTime: string;
  busNumber: string;
  driverName: string;
  driverPhone: string;
  capacity: number;
  availableSeats: number;
  semesterFee: number;
}

const AVAILABLE_BUS_ROUTES: BusRouteInfo[] = [
  {
    routeNumber: 14,
    name: 'Sivakasi ↔ KARE Campus',
    stops: ['Sivakasi New Bus Stand', 'Thiruthangal', 'Alangulam', 'Kalasalingam Campus Main Gate'],
    departureTime: '07:45 AM',
    returnTime: '04:45 PM',
    busNumber: 'TN-67-BE-1420',
    driverName: 'Mr. M. Ramasamy',
    driverPhone: '+91 98421 23414',
    capacity: 54,
    availableSeats: 7,
    semesterFee: 12500
  },
  {
    routeNumber: 8,
    name: 'Srivilliputtur ↔ KARE Campus',
    stops: ['Andal Temple Arch', 'Srivilliputtur Bus Stand', 'Mamsapuram', 'KARE Campus'],
    departureTime: '08:15 AM',
    returnTime: '04:45 PM',
    busNumber: 'TN-67-BE-1408',
    driverName: 'Mr. P. Sundaram',
    driverPhone: '+91 98421 23408',
    capacity: 54,
    availableSeats: 12,
    semesterFee: 9500
  },
  {
    routeNumber: 5,
    name: 'Rajapalayam ↔ KARE Campus',
    stops: ['Old Bus Stand', 'PACR Mills', 'Ayyanar Kovil Jn', 'Srivilliputtur Bypass', 'KARE Campus'],
    departureTime: '08:00 AM',
    returnTime: '04:45 PM',
    busNumber: 'TN-67-BE-1405',
    driverName: 'Mr. K. Gurusamy',
    driverPhone: '+91 98421 23405',
    capacity: 54,
    availableSeats: 4,
    semesterFee: 11000
  },
  {
    routeNumber: 1,
    name: 'Madurai (Periyar) ↔ KARE Campus',
    stops: ['Periyar Bus Stand', 'Tirumangalam', 'T.Kallupatti', 'Krishnankoil Arch', 'KARE Campus'],
    departureTime: '07:15 AM',
    returnTime: '05:00 PM',
    busNumber: 'TN-67-BE-1401',
    driverName: 'Mr. A. Selvam',
    driverPhone: '+91 98421 23401',
    capacity: 54,
    availableSeats: 9,
    semesterFee: 16500
  },
  {
    routeNumber: 12,
    name: 'Virudhunagar ↔ KARE Campus',
    stops: ['Collectorate Office', 'Virudhunagar Old Bus Stand', 'Amathur Jn', 'KARE Campus'],
    departureTime: '07:30 AM',
    returnTime: '04:45 PM',
    busNumber: 'TN-67-BE-1412',
    driverName: 'Mr. R. Kumar',
    driverPhone: '+91 98421 23412',
    capacity: 54,
    availableSeats: 15,
    semesterFee: 14000
  },
  {
    routeNumber: 18,
    name: 'Sattur ↔ KARE Campus',
    stops: ['Sattur Bypass Junction', 'Nalli Jn', 'Vembakottai', 'KARE Campus'],
    departureTime: '07:35 AM',
    returnTime: '04:45 PM',
    busNumber: 'TN-67-BE-1418',
    driverName: 'Mr. S. Marimuthu',
    driverPhone: '+91 98421 23418',
    capacity: 54,
    availableSeats: 18,
    semesterFee: 13500
  }
];

const INITIAL_BOOKINGS: TransportBooking[] = [
  {
    id: 'BUS-2026-0924',
    routeNumber: 14,
    routeName: 'Sivakasi ↔ KARE Campus',
    boardingPoint: 'Sivakasi New Bus Stand (07:45 AM)',
    passType: 'Semester Pass',
    departureTime: '07:45 AM',
    returnTime: '04:45 PM',
    feeAmount: 12500,
    feeStatus: 'Paid',
    passStatus: 'Active',
    validUntil: '31-MAY-2027',
    bookingDate: '10-Jul-2026',
    seatPreference: 'Window Seat'
  }
];

const STORAGE_KEY = 'kare_sis_transport_bookings_v2';

interface TransportBookingViewProps {
  student: StudentProfile;
}

export function TransportBookingView({ student }: TransportBookingViewProps) {
  const [bookings, setBookings] = useState<TransportBooking[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch {
      // ignore
    }
    return INITIAL_BOOKINGS;
  });

  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedRouteNum, setSelectedRouteNum] = useState<number>(14);
  const [selectedPassType, setSelectedPassType] = useState<'Semester Pass' | 'Annual Pass' | 'Monthly Pass' | 'Exam Shuttle'>('Semester Pass');
  const [boardingStop, setBoardingStop] = useState('');
  const [seatPreference, setSeatPreference] = useState('Window');
  const [emergencyPhone, setEmergencyPhone] = useState('+91 94432 18920');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [viewingPass, setViewingPass] = useState<TransportBooking | null>(null);
  const [activeTabSub, setActiveTabSub] = useState<'myPass' | 'routes' | 'history'>('myPass');
  const [routeSearch, setRouteSearch] = useState('');

  // Synchronize localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  const activeRoute = AVAILABLE_BUS_ROUTES.find((r) => r.routeNumber === selectedRouteNum) || AVAILABLE_BUS_ROUTES[0];

  // Set default boarding stop when route changes
  useEffect(() => {
    if (activeRoute.stops.length > 0) {
      setBoardingStop(activeRoute.stops[0]);
    }
  }, [selectedRouteNum, activeRoute]);

  const activePass = bookings.find((b) => b.passStatus === 'Active') || bookings[0];

  const handleOpenBookingModalForRoute = (routeNumber: number) => {
    setSelectedRouteNum(routeNumber);
    setShowBookingModal(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let fee = activeRoute.semesterFee;
    if (selectedPassType === 'Annual Pass') fee = Math.round(activeRoute.semesterFee * 1.85);
    if (selectedPassType === 'Monthly Pass') fee = Math.round(activeRoute.semesterFee / 4.5);
    if (selectedPassType === 'Exam Shuttle') fee = 800;

    const newBooking: TransportBooking = {
      id: 'BUS-2026-' + Math.floor(1000 + Math.random() * 9000),
      routeNumber: activeRoute.routeNumber,
      routeName: activeRoute.name,
      boardingPoint: `${boardingStop} (${activeRoute.departureTime})`,
      passType: selectedPassType,
      departureTime: activeRoute.departureTime,
      returnTime: activeRoute.returnTime,
      feeAmount: fee,
      feeStatus: 'Paid',
      passStatus: 'Active',
      validUntil: selectedPassType === 'Monthly Pass' ? '30-Nov-2026' : '31-MAY-2027',
      bookingDate: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      seatPreference: seatPreference + ' Seat'
    };

    // Mark previous active passes as Approved/Archived
    const updatedBookings = [
      newBooking,
      ...bookings.map((b) => (b.passStatus === 'Active' ? { ...b, passStatus: 'Approved' as const } : b))
    ];

    setBookings(updatedBookings);
    setShowBookingModal(false);
    setToastMessage(`Transport pass booked successfully for Route #${activeRoute.routeNumber}!`);
    setTimeout(() => setToastMessage(null), 4000);
    setActiveTabSub('myPass');
  };

  const filteredRoutes = AVAILABLE_BUS_ROUTES.filter(
    (r) =>
      r.name.toLowerCase().includes(routeSearch.toLowerCase()) ||
      r.stops.some((s) => s.toLowerCase().includes(routeSearch.toLowerCase())) ||
      r.routeNumber.toString().includes(routeSearch)
  );

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans text-xs space-y-5">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded shadow-lg flex items-center gap-2 text-xs animate-bounce font-medium">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Transport Header Card */}
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
        <div className="bg-[#3c8dbc] text-white px-4 py-2.5 font-medium text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Bus className="w-4 h-4" />
            <span>KARE Transport &amp; University Transit Bus Portal</span>
          </div>
          <button
            onClick={() => setShowBookingModal(true)}
            className="bg-white text-[#3c8dbc] hover:bg-sky-50 font-medium text-xs px-3 py-1 rounded-[2px] shadow-2xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>Book / Renew Bus Pass</span>
          </button>
        </div>

        {/* Sub Navigation Tabs */}
        <div className="px-4 border-b border-slate-200 bg-slate-50/70 flex gap-4 text-xs font-medium">
          <button
            onClick={() => setActiveTabSub('myPass')}
            className={`py-2.5 border-b-2 cursor-pointer transition-colors ${
              activeTabSub === 'myPass'
                ? 'border-[#3c8dbc] text-[#3c8dbc] font-bold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            My Digital Bus Pass
          </button>
          <button
            onClick={() => setActiveTabSub('routes')}
            className={`py-2.5 border-b-2 cursor-pointer transition-colors ${
              activeTabSub === 'routes'
                ? 'border-[#3c8dbc] text-[#3c8dbc] font-bold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Available Bus Routes &amp; Schedule ({AVAILABLE_BUS_ROUTES.length})
          </button>
          <button
            onClick={() => setActiveTabSub('history')}
            className={`py-2.5 border-b-2 cursor-pointer transition-colors ${
              activeTabSub === 'history'
                ? 'border-[#3c8dbc] text-[#3c8dbc] font-bold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Pass Booking History ({bookings.length})
          </button>
        </div>

        {/* Tab 1: My Digital Bus Pass */}
        {activeTabSub === 'myPass' && (
          <div className="p-5 space-y-5">
            {activePass ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Visual Digital Card */}
                <div className="lg:col-span-7 rounded-xl bg-gradient-to-br from-slate-900 via-rose-950 to-slate-950 text-white p-5 shadow-md border border-rose-900/80 space-y-4">
                  <div className="flex items-center justify-between border-b border-rose-900/60 pb-2.5">
                    <div>
                      <div className="font-cinzel text-xs font-bold text-amber-300 tracking-wider">
                        KALASALINGAM UNIVERSITY TRANSIT
                      </div>
                      <div className="text-[10px] text-rose-200 font-sans">
                        Official Student Transit Bus Pass &bull; Even Semester 2026-27
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-bold bg-rose-900/80 px-2.5 py-0.5 rounded text-amber-300 border border-amber-400/30">
                      {activePass.id}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5 flex-1">
                      <div className="text-base font-bold text-white tracking-wide">{student.name}</div>
                      <div className="text-xs font-mono text-rose-200">
                        Reg No: <strong>{student.registerNumber}</strong> &bull; {student.program}
                      </div>
                      <div className="pt-2 text-xs text-amber-300 font-semibold flex items-center gap-1.5">
                        <Bus className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>Route #{activePass.routeNumber}: {activePass.routeName}</span>
                      </div>
                      <div className="text-[11px] text-slate-200 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        <span>Boarding: <strong>{activePass.boardingPoint}</strong></span>
                      </div>
                      <div className="text-[11px] text-slate-300 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        <span>Timings: Dep: {activePass.departureTime} &bull; Return: {activePass.returnTime}</span>
                      </div>
                    </div>

                    {/* QR Code */}
                    <div className="flex flex-col items-center bg-white p-2.5 rounded-lg shrink-0 shadow-inner">
                      <QrCode className="w-24 h-24 text-slate-950" />
                      <span className="text-[9px] font-mono text-slate-700 font-bold mt-1">
                        SCAN TO VERIFY
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-rose-900/60 pt-2.5 flex flex-wrap items-center justify-between text-[11px] text-rose-200/90 gap-2">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Pass Type: <strong>{activePass.passType}</strong> ({activePass.feeStatus})</span>
                    </div>
                    <div>
                      Valid Till: <strong className="font-mono text-amber-300">{activePass.validUntil}</strong>
                    </div>
                  </div>
                </div>

                {/* Right Column: Actions & Details */}
                <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <h3 className="font-bold text-slate-800 text-xs">Pass Verification &amp; Quick Actions</h3>
                    <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px] border border-emerald-300">
                      Active &bull; Validated
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-700">
                    <div className="flex justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500">Seat Preference:</span>
                      <span className="font-semibold text-slate-800">{activePass.seatPreference}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500">Transit Fee Paid:</span>
                      <span className="font-bold font-mono text-emerald-700">₹{activePass.feeAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500">Booked Date:</span>
                      <span className="font-mono text-slate-800">{activePass.bookingDate}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500">Assigned Bus:</span>
                      <span className="font-mono font-semibold text-slate-800">TN-67-BE-1420 (Route #14)</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-500">Driver Helpline:</span>
                      <span className="font-mono font-medium text-slate-800">+91 98421 23414</span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={() => window.print()}
                      className="flex-1 py-1.5 px-3 bg-[#3c8dbc] hover:bg-[#367fa9] text-white rounded text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print / Download Pass</span>
                    </button>
                    <button
                      onClick={() => setShowBookingModal(true)}
                      className="py-1.5 px-3 bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 rounded text-xs font-medium cursor-pointer"
                    >
                      Change Route
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-10 bg-slate-50 border border-dashed border-slate-300 rounded p-6">
                <Bus className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <h3 className="font-bold text-slate-800 text-sm">No Active Transport Pass Found</h3>
                <p className="text-slate-500 text-xs max-w-md mx-auto mt-1 mb-4">
                  You currently do not have an active university transit pass registered for Even Semester 2026-27.
                </p>
                <button
                  onClick={() => setShowBookingModal(true)}
                  className="px-4 py-2 bg-[#3c8dbc] text-white rounded text-xs font-semibold hover:bg-[#367fa9] cursor-pointer"
                >
                  Book Transport Pass Now
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Available Bus Routes Directory */}
        {activeTabSub === 'routes' && (
          <div className="p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-slate-700 text-xs">
                Official University Commuter Fleet connecting Sivakasi, Madurai, Rajapalayam, Srivilliputtur, Virudhunagar &amp; Sattur.
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search route or boarding stop..."
                  value={routeSearch}
                  onChange={(e) => setRouteSearch(e.target.value)}
                  className="border border-slate-300 rounded px-2.5 py-1 text-xs outline-none focus:border-[#3c8dbc] w-64 bg-white"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2 pointer-events-none" />
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                    <th className="py-2.5 px-3 text-center border-r border-slate-200 w-16">Route #</th>
                    <th className="py-2.5 px-4 border-r border-slate-200 min-w-[180px]">Destination / Name</th>
                    <th className="py-2.5 px-4 border-r border-slate-200 min-w-[220px]">Key Pickup Stops</th>
                    <th className="py-2.5 px-3 border-r border-slate-200 w-28">Morning Dep</th>
                    <th className="py-2.5 px-3 border-r border-slate-200 w-32">Vehicle / Driver</th>
                    <th className="py-2.5 px-3 text-center border-r border-slate-200 w-24">Seats Left</th>
                    <th className="py-2.5 px-3 border-r border-slate-200 w-28">Semester Fee</th>
                    <th className="py-2.5 px-3 text-center w-28">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {filteredRoutes.map((route) => {
                    const isBooked = activePass?.routeNumber === route.routeNumber;
                    return (
                      <tr key={route.routeNumber} className="hover:bg-slate-50/70">
                        <td className="py-3 px-3 text-center border-r border-slate-100 font-mono font-bold text-[#3c8dbc]">
                          #{route.routeNumber}
                        </td>
                        <td className="py-3 px-4 border-r border-slate-100 font-semibold text-slate-900">
                          {route.name}
                        </td>
                        <td className="py-3 px-4 border-r border-slate-100 text-slate-600 text-[11px]">
                          {route.stops.join(' ➔ ')}
                        </td>
                        <td className="py-3 px-3 border-r border-slate-100 font-mono text-slate-700">
                          {route.departureTime}
                        </td>
                        <td className="py-3 px-3 border-r border-slate-100 text-[11px]">
                          <div className="font-mono text-slate-800">{route.busNumber}</div>
                          <div className="text-slate-500">{route.driverName}</div>
                        </td>
                        <td className="py-3 px-3 text-center border-r border-slate-100">
                          <span
                            className={`inline-block px-2 py-0.5 rounded font-mono font-bold text-[11px] ${
                              route.availableSeats <= 5
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {route.availableSeats} / {route.capacity}
                          </span>
                        </td>
                        <td className="py-3 px-3 border-r border-slate-100 font-mono font-bold text-slate-800">
                          ₹{route.semesterFee.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3 px-3 text-center">
                          {isBooked ? (
                            <span className="text-xs text-emerald-700 font-bold inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Current</span>
                            </span>
                          ) : (
                            <button
                              onClick={() => handleOpenBookingModalForRoute(route.routeNumber)}
                              className="px-2.5 py-1 bg-[#3c8dbc] hover:bg-[#367fa9] text-white rounded text-xs font-medium cursor-pointer shadow-2xs"
                            >
                              Book Pass
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Pass Booking History */}
        {activeTabSub === 'history' && (
          <div className="p-5 space-y-4">
            <div className="overflow-x-auto border border-slate-200 rounded">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                    <th className="py-2.5 px-3 text-center border-r border-slate-200 w-12">S.No</th>
                    <th className="py-2.5 px-3 border-r border-slate-200 w-32">Pass Ref ID</th>
                    <th className="py-2.5 px-4 border-r border-slate-200 min-w-[200px]">Route &amp; Stop</th>
                    <th className="py-2.5 px-3 border-r border-slate-200 w-28">Pass Type</th>
                    <th className="py-2.5 px-3 border-r border-slate-200 w-24">Fee Status</th>
                    <th className="py-2.5 px-3 border-r border-slate-200 w-28">Valid Till</th>
                    <th className="py-2.5 px-3 text-center border-r border-slate-200 w-24">Status</th>
                    <th className="py-2.5 px-3 text-center w-24">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {bookings.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="py-3 px-3 text-center border-r border-slate-100 font-medium text-slate-600">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-3 border-r border-slate-100 font-mono font-bold text-[#3c8dbc]">
                        {item.id}
                      </td>
                      <td className="py-3 px-4 border-r border-slate-100">
                        <div className="font-semibold text-slate-900">Route #{item.routeNumber}: {item.routeName}</div>
                        <div className="text-[11px] text-slate-500">{item.boardingPoint}</div>
                      </td>
                      <td className="py-3 px-3 border-r border-slate-100 font-medium">
                        {item.passType}
                      </td>
                      <td className="py-3 px-3 border-r border-slate-100">
                        <span className="inline-flex items-center gap-1 font-mono font-semibold text-emerald-700">
                          ₹{item.feeAmount} ({item.feeStatus})
                        </span>
                      </td>
                      <td className="py-3 px-3 border-r border-slate-100 font-mono text-slate-700">
                        {item.validUntil}
                      </td>
                      <td className="py-3 px-3 text-center border-r border-slate-100">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold ${
                            item.passStatus === 'Active'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item.passStatus}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <button
                          onClick={() => setViewingPass(item)}
                          className="text-[#3c8dbc] hover:underline font-medium text-xs cursor-pointer"
                        >
                          View Pass
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* MODAL: Book University Transport Pass Form */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded shadow-xl max-w-lg w-full border border-slate-300 overflow-hidden my-6">
            <div className="bg-[#3c8dbc] text-white px-5 py-3 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm">University Transit Pass Booking</h3>
                <p className="text-[11px] text-sky-100">KARE Student Commute Application &bull; Session 2026-27</p>
              </div>
              <button
                onClick={() => setShowBookingModal(false)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="p-5 space-y-4 text-xs">
              {/* Route Picker */}
              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Select University Route <span className="text-rose-500">*</span>
                </label>
                <select
                  value={selectedRouteNum}
                  onChange={(e) => setSelectedRouteNum(parseInt(e.target.value, 10))}
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs bg-white text-slate-800 outline-none focus:border-[#3c8dbc]"
                >
                  {AVAILABLE_BUS_ROUTES.map((r) => (
                    <option key={r.routeNumber} value={r.routeNumber}>
                      Route #{r.routeNumber}: {r.name} (Departs {r.departureTime} &bull; ₹{r.semesterFee.toLocaleString('en-IN')})
                    </option>
                  ))}
                </select>
              </div>

              {/* Boarding Point Dropdown */}
              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Designated Boarding Point <span className="text-rose-500">*</span>
                </label>
                <select
                  value={boardingStop}
                  onChange={(e) => setBoardingStop(e.target.value)}
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs bg-white text-slate-800 outline-none focus:border-[#3c8dbc]"
                  required
                >
                  {activeRoute.stops.map((stop) => (
                    <option key={stop} value={stop}>
                      {stop}
                    </option>
                  ))}
                </select>
              </div>

              {/* Pass Duration */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Pass Duration</label>
                  <select
                    value={selectedPassType}
                    onChange={(e) => setSelectedPassType(e.target.value as any)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs bg-white text-slate-800 outline-none focus:border-[#3c8dbc]"
                  >
                    <option value="Semester Pass">Semester Pass (Even 2026-27)</option>
                    <option value="Annual Pass">Annual Pass (Full Year)</option>
                    <option value="Monthly Pass">Monthly Pass (30 Days)</option>
                    <option value="Exam Shuttle">Special Exam Shuttle</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Seat Preference</label>
                  <select
                    value={seatPreference}
                    onChange={(e) => setSeatPreference(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs bg-white text-slate-800 outline-none focus:border-[#3c8dbc]"
                  >
                    <option value="Window">Window Seat</option>
                    <option value="Aisle">Aisle Seat</option>
                    <option value="Front Row">Front Row (First 4 rows)</option>
                    <option value="Any">Any Available Seat</option>
                  </select>
                </div>
              </div>

              {/* Contact Phone */}
              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Contact / Emergency Phone Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={emergencyPhone}
                  onChange={(e) => setEmergencyPhone(e.target.value)}
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 outline-none focus:border-[#3c8dbc]"
                  required
                />
              </div>

              {/* Pricing & Fee Summary */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded space-y-1">
                <div className="flex justify-between font-medium text-slate-700">
                  <span>Selected Route:</span>
                  <span className="font-bold text-slate-900">Route #{activeRoute.routeNumber} ({activeRoute.name})</span>
                </div>
                <div className="flex justify-between font-medium text-slate-700">
                  <span>Transit Fee:</span>
                  <span className="font-mono font-bold text-emerald-700 text-sm">
                    ₹
                    {(
                      selectedPassType === 'Annual Pass'
                        ? Math.round(activeRoute.semesterFee * 1.85)
                        : selectedPassType === 'Monthly Pass'
                        ? Math.round(activeRoute.semesterFee / 4.5)
                        : selectedPassType === 'Exam Shuttle'
                        ? 800
                        : activeRoute.semesterFee
                    ).toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 pt-1">
                  Transit pass fee includes round-trip daily transportation, maintenance surcharge, and GPS-tracked biometric onboard scanning.
                </p>
              </div>

              {/* Form buttons */}
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs rounded font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#3c8dbc] hover:bg-[#367fa9] text-white text-xs font-medium rounded shadow-2xs cursor-pointer flex items-center gap-1.5"
                >
                  <Bus className="w-4 h-4" />
                  <span>Confirm Transport Booking</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: View Single Pass Details */}
      {viewingPass && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded shadow-xl max-w-sm w-full border border-slate-300 overflow-hidden">
            <div className="bg-[#3c8dbc] text-white px-5 py-3 flex items-center justify-between">
              <span className="font-semibold text-sm">Bus Pass Inspection</span>
              <button
                onClick={() => setViewingPass(null)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <div className="text-center pb-2 border-b border-slate-200">
                <div className="font-bold text-sm text-slate-900">{student.name}</div>
                <div className="text-slate-500 font-mono text-[11px]">{student.registerNumber}</div>
                <div className="mt-2 text-xs font-bold text-[#3c8dbc]">
                  Route #{viewingPass.routeNumber}: {viewingPass.routeName}
                </div>
              </div>

              <div className="space-y-1.5 text-slate-700">
                <div className="flex justify-between">
                  <span className="text-slate-500">Pass Reference:</span>
                  <span className="font-mono font-bold">{viewingPass.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Boarding Stop:</span>
                  <span className="font-semibold">{viewingPass.boardingPoint}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Departure / Return:</span>
                  <span className="font-mono">{viewingPass.departureTime} / {viewingPass.returnTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Pass Type:</span>
                  <span>{viewingPass.passType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Validity:</span>
                  <span className="font-mono font-bold text-emerald-700">{viewingPass.validUntil}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1 bg-[#3c8dbc] text-white rounded text-xs font-medium cursor-pointer"
                >
                  Print
                </button>
                <button
                  onClick={() => setViewingPass(null)}
                  className="px-3 py-1 bg-slate-100 text-slate-700 rounded text-xs font-medium cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
