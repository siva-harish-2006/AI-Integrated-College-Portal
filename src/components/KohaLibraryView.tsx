import { useState } from 'react';
import { BookOpen, Search, CheckCircle2, RotateCw, ExternalLink, Library, AlertCircle } from 'lucide-react';

interface IssuedBook {
  accessionNo: string;
  title: string;
  author: string;
  issueDate: string;
  dueDate: string;
  renewalCount: number;
  status: 'Active' | 'Renewed';
}

export function KohaLibraryView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchCategory, setSearchCategory] = useState<'all' | 'title' | 'author' | 'subject'>('all');
  const [books, setBooks] = useState<IssuedBook[]>([
    {
      accessionNo: 'ACC-84920',
      title: 'Introduction to Algorithms (4th Edition)',
      author: 'Thomas H. Cormen, Charles E. Leiserson',
      issueDate: '15-Sep-2026',
      dueDate: '15-Oct-2026',
      renewalCount: 0,
      status: 'Active'
    },
    {
      accessionNo: 'ACC-72109',
      title: 'Computer Networking: A Top-Down Approach',
      author: 'James F. Kurose, Keith W. Ross',
      issueDate: '20-Sep-2026',
      dueDate: '20-Oct-2026',
      renewalCount: 1,
      status: 'Renewed'
    },
    {
      accessionNo: 'ACC-91044',
      title: 'Operating System Concepts (10th Edition)',
      author: 'Abraham Silberschatz, Peter B. Galvin',
      issueDate: '28-Sep-2026',
      dueDate: '28-Oct-2026',
      renewalCount: 0,
      status: 'Active'
    }
  ]);
  const [renewalSuccess, setRenewalSuccess] = useState<string | null>(null);
  const [searchStatus, setSearchStatus] = useState<string | null>(null);

  const handleSearchOPAC = () => {
    if (!searchTerm.trim()) {
      setSearchStatus('Please enter a search keyword or title.');
      setTimeout(() => setSearchStatus(null), 3000);
      return;
    }
    setSearchStatus(`Found 14 relevant holdings in Central Library Stack Room for "${searchTerm}".`);
    setTimeout(() => setSearchStatus(null), 5000);
  };

  const handleRenewBook = (accNo: string) => {
    setBooks((prev) =>
      prev.map((b) => {
        if (b.accessionNo === accNo) {
          return {
            ...b,
            dueDate: '15-Nov-2026',
            renewalCount: b.renewalCount + 1,
            status: 'Renewed'
          };
        }
        return b;
      })
    );
    setRenewalSuccess(`Book ${accNo} successfully renewed for 30 additional days.`);
    setTimeout(() => setRenewalSuccess(null), 4000);
  };

  const eResources = [
    { name: 'IEEE Xplore Digital Library', desc: 'Journals, transactions, and conference proceedings', url: 'https://ieeexplore.ieee.org' },
    { name: 'ScienceDirect (Elsevier)', desc: 'Peer-reviewed physical sciences & engineering research', url: 'https://www.sciencedirect.com' },
    { name: 'DELNET Network', desc: 'Inter-library loan and resource sharing', url: 'https://delnet.in' },
    { name: 'NPTEL Video Courses & Web Notes', desc: 'IIT/IISc certified semester video lectures', url: 'https://nptel.ac.in' }
  ];

  return (
    <div className="p-4 sm:p-6 bg-[#f4f6f9] min-h-full font-sans text-xs space-y-5">
      {/* Top Banner / OPAC Catalogue Search */}
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
        <div className="bg-[#3c8dbc] text-white px-4 py-2.5 font-medium text-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Library className="w-4 h-4" />
            <span>Koha ILS - Central Library OPAC Portal</span>
          </div>
          <span className="text-[11px] font-normal">Kalasalingam Central Library</span>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <select
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value as any)}
              className="border border-slate-300 rounded-[2px] px-3 py-1.5 text-xs bg-white outline-none w-full sm:w-44"
            >
              <option value="all">Keyword (All fields)</option>
              <option value="title">Book Title</option>
              <option value="author">Author</option>
              <option value="subject">Subject / Dept</option>
            </select>

            <div className="relative flex-1 w-full">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search over 120,000+ print volumes, textbooks, reference books..."
                className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-[2px] text-xs outline-none focus:border-[#3c8dbc] bg-white font-sans"
              />
            </div>

            <button
              onClick={handleSearchOPAC}
              className="w-full sm:w-auto px-5 py-1.5 bg-[#337ab7] hover:bg-[#286090] text-white font-bold rounded-[2px] cursor-pointer text-xs"
            >
              Search OPAC
            </button>
          </div>

          {searchStatus && (
            <div className="p-2.5 bg-blue-50 border border-blue-200 text-blue-800 rounded-[2px] text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-blue-600 shrink-0" />
              <span>{searchStatus}</span>
            </div>
          )}

          <div className="text-[11px] text-slate-500 flex flex-wrap gap-4 border-t border-slate-100 pt-3">
            <span>Library Working Hours: <strong>08:00 AM - 09:00 PM (Mon - Sat)</strong></span>
            <span>Borrowing Limit: <strong>4 Books (B.Tech Students)</strong></span>
            <span>Overdue Fine: <strong>₹1.00 / day / volume</strong></span>
          </div>
        </div>
      </div>

      {/* Alert banner if book renewed */}
      {renewalSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-[2px] flex items-center gap-2 text-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{renewalSuccess}</span>
        </div>
      )}

      {/* Currently Issued Books Table */}
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 overflow-hidden">
        <div className="bg-[#00c0ef] text-white px-4 py-2 font-medium text-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span>Currently Issued Books & Circulation Status</span>
          </div>
          <span className="text-[11px]">{books.length} Active Checkouts</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-200 text-slate-800 font-bold text-xs">
                <th className="py-2.5 px-3 border-r border-slate-100">Accession No</th>
                <th className="py-2.5 px-4 border-r border-slate-100 min-w-[220px]">Book Title</th>
                <th className="py-2.5 px-4 border-r border-slate-100">Author</th>
                <th className="py-2.5 px-3 border-r border-slate-100 text-center">Issue Date</th>
                <th className="py-2.5 px-3 border-r border-slate-100 text-center">Due Date</th>
                <th className="py-2.5 px-3 border-r border-slate-100 text-center">Renewals</th>
                <th className="py-2.5 px-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {books.map((b) => (
                <tr key={b.accessionNo} className="hover:bg-slate-50">
                  <td className="py-2.5 px-3 border-r border-slate-100 font-mono font-medium">{b.accessionNo}</td>
                  <td className="py-2.5 px-4 border-r border-slate-100 font-semibold">{b.title}</td>
                  <td className="py-2.5 px-4 border-r border-slate-100 text-slate-600">{b.author}</td>
                  <td className="py-2.5 px-3 border-r border-slate-100 text-center font-mono">{b.issueDate}</td>
                  <td className="py-2.5 px-3 border-r border-slate-100 text-center font-mono font-bold text-slate-900">{b.dueDate}</td>
                  <td className="py-2.5 px-3 border-r border-slate-100 text-center">{b.renewalCount} / 2</td>
                  <td className="py-2.5 px-3 text-center">
                    <button
                      onClick={() => handleRenewBook(b.accessionNo)}
                      disabled={b.renewalCount >= 2}
                      className={`px-3 py-1 text-xs rounded-[2px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                        b.renewalCount >= 2
                          ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                          : 'bg-[#337ab7] hover:bg-[#286090] text-white shadow-2xs'
                      }`}
                    >
                      <RotateCw className="w-3 h-3" />
                      <span>{b.renewalCount >= 2 ? 'Max Renewed' : 'Renew'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Digital Library E-Resources */}
      <div className="bg-white rounded-xs shadow-xs border border-slate-200 p-5 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <ExternalLink className="w-4 h-4 text-[#3c8dbc]" />
          <span>Subscribed Digital Library Portals & E-Journals</span>
        </h3>
        <p className="text-slate-500 text-xs">
          Accessible through KARE Campus Wi-Fi and remote VPN institutional authentication.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {eResources.map((res) => (
            <a
              key={res.name}
              href={res.url}
              target="_blank"
              rel="noreferrer"
              className="p-3 border border-slate-200 rounded-[2px] hover:border-[#3c8dbc] hover:bg-slate-50/60 transition-colors flex items-start justify-between group"
            >
              <div>
                <div className="font-bold text-slate-800 group-hover:text-[#3c8dbc]">{res.name}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{res.desc}</div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#3c8dbc] shrink-0 ml-2 mt-0.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
