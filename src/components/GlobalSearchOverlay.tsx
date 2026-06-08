import React, { useState, useEffect, useRef } from "react";
import { useApp } from "../store";
import { 
  X, 
  Search, 
  Users, 
  Banknote, 
  Folder, 
  FileText, 
  UserSquare2 
} from "lucide-react";

interface GlobalSearchOverlayProps {
  onClose: () => void;
}

export const GlobalSearchOverlay: React.FC<GlobalSearchOverlayProps> = ({ onClose }) => {
  const { customers, loans, documents, users, reports, setActiveRoute, setSelectedCustomerId, setSelectedLoanId } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSelectCustomer = (id: string) => {
    setSelectedCustomerId(id);
    setActiveRoute("/customers");
    onClose();
  };

  const handleSelectLoan = (id: string) => {
    setSelectedLoanId(id);
    setActiveRoute("/eloan");
    onClose();
  };

  const handleSelectDoc = () => {
    setActiveRoute("/documents");
    onClose();
  };

  const clean = searchTerm.trim().toLowerCase();

  // Group matching
  const matchingCustomers = clean ? customers.filter(c => 
    c.name.toLowerCase().includes(clean) || 
    c.id.toLowerCase().includes(clean) || 
    (c.nidNumber && c.nidNumber.includes(clean)) ||
    c.mobile.includes(clean)
  ) : [];

  const matchingLoans = clean ? loans.filter(l => 
    l.id.toLowerCase().includes(clean) || 
    l.customerName.toLowerCase().includes(clean) ||
    l.specificProduct.toLowerCase().includes(clean)
  ) : [];

  const matchingDocs = clean ? documents.filter(d => 
    d.name.toLowerCase().includes(clean) || 
    d.type.toLowerCase().includes(clean) ||
    d.linkedEntityId.toLowerCase().includes(clean)
  ) : [];

  const matchingUsers = clean ? users.filter(u => 
    u.name.toLowerCase().includes(clean) || 
    u.email.toLowerCase().includes(clean) ||
    u.role.toLowerCase().includes(clean)
  ) : [];

  const matchingReports = clean ? reports.filter(r => 
    r.title.toLowerCase().includes(clean) || 
    r.reportType.toLowerCase().includes(clean)
  ) : [];

  const hasAnyResults = 
    matchingCustomers.length > 0 || 
    matchingLoans.length > 0 || 
    matchingDocs.length > 0 || 
    matchingUsers.length > 0 || 
    matchingReports.length > 0;

  // Flatten results for keyboard traversal
  const flatResults: { id: string; action: () => void }[] = [];
  matchingCustomers.forEach(item => {
    flatResults.push({ id: item.id, action: () => handleSelectCustomer(item.id) });
  });
  matchingLoans.forEach(item => {
    flatResults.push({ id: item.id, action: () => handleSelectLoan(item.id) });
  });
  matchingDocs.forEach(item => {
    flatResults.push({ id: item.id, action: handleSelectDoc });
  });
  matchingUsers.forEach(item => {
    flatResults.push({ id: item.id, action: () => {} });
  });
  matchingReports.forEach(item => {
    flatResults.push({ id: item.id, action: () => { setActiveRoute("/reports"); onClose(); } });
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (!clean || flatResults.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx(prev => (prev + 1) % flatResults.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx(prev => (prev - 1 + flatResults.length) % flatResults.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (flatResults[activeIdx]) {
          flatResults[activeIdx].action();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, clean, flatResults, activeIdx]);

  return (
    <div id="global-search-modal" className="fixed inset-0 z-50 flex items-start justify-center pt-20 animate-fade-in">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />
      
      <div className="relative bg-white rounded-xl shadow-2xl border border-neutral-300 w-full max-w-2xl overflow-hidden flex flex-col max-h-[600px] z-10 mx-4">
        
        {/* Search header bar */}
        <div className="p-4 border-b border-neutral-300 flex items-center gap-3 bg-neutral-50">
          <Search className="w-5 h-5 text-neutral-500" />
          <input 
            ref={inputRef}
            type="text"
            placeholder="Search NID, name, application ID, or mobile..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setActiveIdx(0);
            }}
            className="flex-1 bg-transparent border-none text-sm text-neutral-900 focus:outline-none placeholder-neutral-400"
          />
          {searchTerm && (
            <button 
              onClick={() => {
                setSearchTerm("");
                setActiveIdx(0);
              }}
              className="p-1 rounded-full hover:bg-neutral-200 text-neutral-500"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={onClose}
            className="text-xs text-neutral-500 hover:text-neutral-700 bg-neutral-200 px-2 py-1 rounded"
          >
            Esc
          </button>
        </div>

        {/* Search contents */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!clean ? (
            <div className="py-8 text-center text-neutral-500">
              <Search className="w-10 h-10 text-neutral-300 mx-auto mb-2" />
              <p className="text-xs font-semibold">Search matching records in Rivex Tenant</p>
              <p className="text-[11px] text-neutral-400 mt-1">Start typing to fetch customers, loan files, audited statements, and reports.</p>
              
              {/* Recent searches placeholder */}
              <div className="mt-6 max-w-sm mx-auto text-left">
                <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold block mb-2">Recent Searches</span>
                <div className="space-y-1.5 text-xs text-primary-800 font-medium">
                  <div className="p-2 rounded hover:bg-neutral-100 cursor-pointer flex items-center gap-2" onClick={() => { setSearchTerm("Desh"); setActiveIdx(0); }}>
                    <Users className="w-3.5 h-3.5 text-neutral-500" />
                    <span>Desh Garments & Textiles</span>
                  </div>
                  <div className="p-2 rounded hover:bg-neutral-100 cursor-pointer flex items-center gap-2" onClick={() => { setSearchTerm("LN-2026"); setActiveIdx(0); }}>
                    <Banknote className="w-3.5 h-3.5 text-neutral-500" />
                    <span>Active Loan Files</span>
                  </div>
                </div>
              </div>
            </div>
          ) : !hasAnyResults ? (
            <div className="py-12 text-center text-neutral-500">
              <p className="text-xs font-bold">No results found for "{searchTerm}"</p>
              <p className="text-[11px] text-neutral-400 mt-1">Check spelling or search fields: names, IDs, NIDs, or cellphone numbers.</p>
            </div>
          ) : (
            <div className="space-y-4 text-xs">
              
              {/* Group CUSTOMERS */}
              {matchingCustomers.length > 0 && (
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold block mb-1.5">Customers ({matchingCustomers.length})</span>
                  <div className="space-y-1">
                    {matchingCustomers.map((item, idx) => {
                      const absoluteIdx = idx;
                      const isHighlighted = absoluteIdx === activeIdx;
                      return (
                        <div 
                          key={item.id} 
                          onClick={() => handleSelectCustomer(item.id)}
                          className={`p-2 rounded-lg cursor-pointer flex items-center justify-between border transition-all
                            ${isHighlighted 
                              ? "bg-primary-100/80 border-primary-300 shadow-xs" 
                              : "bg-transparent border-transparent hover:bg-primary-100/30"
                            }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <img src={item.avatar} alt="logo" className="w-8 h-8 rounded-full border border-neutral-300 object-cover" />
                            <div>
                              <p className="font-bold text-neutral-800">{item.name}</p>
                              <p className="text-[10px] text-neutral-500">{item.entityType} • {item.id} • {item.mobile}</p>
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-primary-100 text-primary-800 capitalize">{item.kycStatus}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Group APPLICATIONS */}
              {matchingLoans.length > 0 && (
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold block mb-1.5">Active Loan Files ({matchingLoans.length})</span>
                  <div className="space-y-1">
                    {matchingLoans.map((item, idx) => {
                      const absoluteIdx = matchingCustomers.length + idx;
                      const isHighlighted = absoluteIdx === activeIdx;
                      return (
                        <div 
                          key={item.id} 
                          onClick={() => handleSelectLoan(item.id)}
                          className={`p-2 rounded-lg cursor-pointer flex items-center justify-between border transition-all
                            ${isHighlighted 
                              ? "bg-primary-100/80 border-primary-300 shadow-xs" 
                              : "bg-transparent border-transparent hover:bg-primary-100/30"
                            }`}
                        >
                          <div>
                            <p className="font-bold text-neutral-800">{item.id} - {item.specificProduct}</p>
                            <p className="text-[10px] text-neutral-500">Applicant: {item.customerName} • BDT {(item.amount/150000).toFixed(1)} Lakh • Grade: {item.crgGrade}</p>
                          </div>
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-warning-100 text-warning-700 uppercase">{item.status}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Group DOCUMENTS */}
              {matchingDocs.length > 0 && (
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold block mb-1.5">Documents ({matchingDocs.length})</span>
                  <div className="space-y-1">
                    {matchingDocs.map((item, idx) => {
                      const absoluteIdx = matchingCustomers.length + matchingLoans.length + idx;
                      const isHighlighted = absoluteIdx === activeIdx;
                      return (
                        <div 
                          key={item.id} 
                          onClick={handleSelectDoc}
                          className={`p-2 rounded-lg cursor-pointer flex items-center justify-between border transition-all
                            ${isHighlighted 
                              ? "bg-primary-100/80 border-primary-300 shadow-xs" 
                              : "bg-transparent border-transparent hover:bg-primary-100/30"
                            }`}
                        >
                          <div className="flex items-center gap-2">
                            <Folder className="w-4 h-4 text-primary-800" />
                            <div>
                              <p className="font-bold text-neutral-800">{item.name}</p>
                              <p className="text-[10px] text-neutral-500">{item.type} • Uploaded {item.uploadDate} ({item.fileSize})</p>
                            </div>
                          </div>
                          <span className="text-[10px] text-primary-900 font-mono tracking-wide">{item.linkedEntityId}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Group USERS */}
              {matchingUsers.length > 0 && (
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold block mb-1.5">Users & Access Roles ({matchingUsers.length})</span>
                  <div className="space-y-1">
                    {matchingUsers.map((item, idx) => {
                      const absoluteIdx = matchingCustomers.length + matchingLoans.length + matchingDocs.length + idx;
                      const isHighlighted = absoluteIdx === activeIdx;
                      return (
                        <div 
                          key={item.id} 
                          className={`p-2 rounded-lg border transition-all flex items-center gap-2.5
                            ${isHighlighted 
                              ? "bg-neutral-100 border-neutral-300 shadow-xs" 
                              : "bg-transparent border-transparent border-opacity-0"
                            }`}
                        >
                          <img src={item.avatar} alt="avatar" className="w-6 h-6 rounded-full object-cover" />
                          <div>
                            <p className="font-semibold text-neutral-800">{item.name}</p>
                            <p className="text-[10px] text-neutral-500">{item.role} • {item.email}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Group REPORTS */}
              {matchingReports.length > 0 && (
                <div>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold block mb-1.5">Reports Archive ({matchingReports.length})</span>
                  <div className="space-y-1">
                    {matchingReports.map((item, idx) => {
                      const absoluteIdx = matchingCustomers.length + matchingLoans.length + matchingDocs.length + matchingUsers.length + idx;
                      const isHighlighted = absoluteIdx === activeIdx;
                      return (
                        <div 
                          key={item.id} 
                          onClick={() => { setActiveRoute("/reports"); onClose(); }}
                          className={`p-2 rounded-lg cursor-pointer flex items-center justify-between border transition-all
                            ${isHighlighted 
                              ? "bg-neutral-100 border-neutral-300 shadow-xs" 
                              : "bg-transparent border-transparent hover:bg-neutral-50"
                            }`}
                        >
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-neutral-500" />
                            <div>
                              <p className="font-semibold text-neutral-800">{item.title}</p>
                              <p className="text-[10px] text-neutral-500">{item.periodCovered} • {item.format} ({item.size})</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-success-700 capitalize">{item.status}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-neutral-300 bg-neutral-100 text-center flex justify-between text-[11px] text-neutral-400 px-6">
          <span>Search index covers NID database, corporate tags, & active loan streams</span>
          <span>Press <kbd className="border bg-white px-1 font-semibold rounded">↑↓</kbd> to navigate, <kbd className="border bg-white px-1 font-semibold rounded">↵</kbd> to open</span>
        </div>

      </div>
    </div>
  );
};
