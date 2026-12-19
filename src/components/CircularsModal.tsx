import { useState } from 'react';
import { Bell, X, Search, FileText } from 'lucide-react';
import { UNIVERSITY_NOTICES } from '../data/mockData';

interface CircularsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CircularsModal({ isOpen, onClose }: CircularsModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState<'latest' | 'oldest'>('latest');
  const [targetAudience, setTargetAudience] = useState('All');

  if (!isOpen) return null;

  const categories = ['All', 'Exam Cell', 'Academics', 'Fee', 'Hostel'];

  const filteredNotices = [...UNIVERSITY_NOTICES].filter((n) => {
    const matchesCategory = selectedCategory === 'All' || n.category === selectedCategory;
    const matchesSearch =
      n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    return sortOrder === 'latest' ? b.id.localeCompare(a.id) : a.id.localeCompare(b.id);
  });

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-white rounded-xs max-w-2xl w-full p-5 sm:p-6 shadow-2xl border border-slate-300 space-y-4 max-h-[90vh] flex flex-col font-sans">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#3c8dbc]" />
            <h3 className="text-base font-bold text-slate-900">
              Official University Circulars &amp; Notifications
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer text-lg font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Controls Row with Select Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-[2px] border border-slate-200 text-xs">
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-[2px] px-2 py-1 text-xs outline-none focus:border-[#3c8dbc] cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All Circular Categories' : cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Sort Order</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'latest' | 'oldest')}
              className="w-full bg-white border border-slate-300 rounded-[2px] px-2 py-1 text-xs outline-none focus:border-[#3c8dbc] cursor-pointer"
            >
              <option value="latest">Latest Released First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">Target Audience</label>
            <select
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-[2px] px-2 py-1 text-xs outline-none focus:border-[#3c8dbc] cursor-pointer"
            >
              <option value="All">All University Enrollees</option>
              <option value="UG">Undergraduate Engineering</option>
              <option value="PG">Postgraduate Programs</option>
              <option value="Hostel">Hostel Residents</option>
            </select>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative w-full">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search circulars by keyword..."
            className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded-[2px] text-xs outline-none focus:border-[#3c8dbc] bg-white"
          />
        </div>

        {/* Circulars List */}
        <div className="overflow-y-auto space-y-3 flex-1 pr-1">
          {filteredNotices.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">
              No circulars match the selected filter criteria.
            </div>
          ) : (
            filteredNotices.map((notice) => (
              <div
                key={notice.id}
                className="p-3.5 bg-white border border-slate-200 rounded-[2px] hover:border-slate-300 transition-colors shadow-2xs space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-[2px] uppercase tracking-wider ${
                      notice.category === 'Exam Cell'
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : notice.category === 'Academics'
                        ? 'bg-sky-100 text-sky-900 border border-sky-300'
                        : notice.category === 'Fee'
                        ? 'bg-rose-100 text-rose-900 border border-rose-300'
                        : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                    }`}
                  >
                    {notice.category}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Ref: KARE/COE/{2026}/{notice.id.toString().padStart(3, '0')}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-800 leading-snug">
                  {notice.title}
                </h4>

                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {notice.content}
                </p>

                <div className="pt-1 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Issued: {notice.date}</span>
                  <button
                    onClick={() => alert(`Official signed copy for: "${notice.title}" downloaded.`)}
                    className="text-[#3c8dbc] hover:underline font-medium cursor-pointer flex items-center gap-1"
                  >
                    <FileText className="w-3 h-3" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500 shrink-0">
          <span>{filteredNotices.length} circulars found</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#3c8dbc] hover:bg-[#367fa9] text-white rounded-[2px] text-xs font-medium cursor-pointer transition-colors shadow-2xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
