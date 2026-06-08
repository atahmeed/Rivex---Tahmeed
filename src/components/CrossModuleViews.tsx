import React, { useState } from "react";
import { useApp } from "../store";
import { Customer, DocumentItem, AuditLog } from "../types";
import { 
  Users, 
  Search, 
  X, 
  Check, 
  AlertTriangle, 
  Download, 
  FileText, 
  Eye, 
  FolderOpen,
  Calendar,
  Lock,
  ChevronRight,
  ShieldCheck,
  Building,
  UserCheck,
  Inbox
} from "lucide-react";

export const CrossModuleViews: React.FC = () => {
  const { 
    activeRoute, 
    customers, 
    documents, 
    auditLogs, 
    reports,
    showToast,
    selectedCustomerId,
    setSelectedCustomerId
  } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem | null>(null);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedDoc(null);
      }
    };
    if (selectedDoc) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedDoc]);

  // local selected customer for the CUST-02 Customer 360 profile panel
  const activeCustomer = customers.find(c => c.id === selectedCustomerId) || customers[1]; // fallback to Desh Garments

  return (
    <div className="p-6 max-w-[1600px] mx-auto animate-fade-in space-y-6 text-xs text-neutral-800">
      
      {/* ROUTE 1: CUST-01 & CUST-02 - CUSTOMERS MASTER DIRECTORY DIRECTORY */}
      {activeRoute === "/customers" && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex justify-between items-center border-b pb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900 font-sans">
                Corporate Directory (Customer 360)
              </h1>
              <p className="text-neutral-500 mt-1">
                Unified single-pane-of-glass overview across eKYC, credit facility pipelines, and audited balance sheets.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Col list (cols 1-4) */}
            <div className="lg:col-span-4 bg-white border border-neutral-300 rounded-xl p-4 space-y-4">
              <span className="text-[10px] font-mono font-bold uppercase text-neutral-400 block mb-1">Corporate Registries</span>
              
              <div className="flex items-center gap-2 bg-neutral-50 border p-2 rounded-lg text-xs">
                <Search className="w-4 h-4 text-neutral-400" />
                <input 
                  type="text" 
                  placeholder="Filter directory names..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none text-xs focus:outline-none w-full"
                />
              </div>

              <div className="space-y-2 max-h-[500px] overflow-y-auto">
                {customers
                  .filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map(c => {
                    const isSelected = activeCustomer?.id === c.id;
                    return (
                      <div 
                        key={c.id}
                        onClick={() => setSelectedCustomerId(c.id)}
                        className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between
                          ${isSelected 
                            ? "border-primary-700 bg-primary-100/35 font-bold" 
                            : "bg-white border-neutral-200 hover:border-primary-550"
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <img src={c.avatar} alt="avatar" className="w-8 h-8 rounded-full object-cover border border-neutral-300" />
                          <div>
                            <p className="font-bold text-neutral-800 leading-tight">{c.name}</p>
                            <span className="text-[10px] text-neutral-400 font-mono">{c.id}</span>
                          </div>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase
                          ${c.kycStatus === "Complete" ? "bg-success-100 text-success-700" : "bg-warning-100 text-warning-700"}`}>
                          {c.kycStatus}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Right Customer 360 detailed sheet (cols 5-12) */}
            <div className="lg:col-span-8 bg-white border border-neutral-300 rounded-xl p-6 space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4">
                <div className="flex items-center gap-3">
                  <img src={activeCustomer.avatar} alt="avatar" className="w-16 h-16 rounded-full object-cover border-2 border-primary-500" />
                  <div>
                    <h2 className="text-lg md:text-xl font-black text-neutral-900 leading-none">{activeCustomer.name}</h2>
                    <p className="text-[11px] text-neutral-500 mt-1.5 font-mono">Registry Reference ID: {activeCustomer.id} • {activeCustomer.entityType}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-neutral-400 uppercase tracking-widest font-mono font-bold block mb-1">AGGREGATE EXPOSURE</span>
                  <span className="text-xl font-bold font-mono text-neutral-950">{(activeCustomer.totalExposure/10000000).toFixed(1)} Crore BDT</span>
                </div>
              </div>

              {/* Grid 360 sub widgets */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border bg-neutral-50 text-center">
                  <span className="text-[10px] text-neutral-400 font-bold block font-mono">KYC STATUS STATE</span>
                  <span className="text-sm font-bold text-success-750 block mt-1.5 uppercase">{activeCustomer.kycStatus}</span>
                  <span className="text-[10px] text-neutral-500 block mt-1">Verified: {activeCustomer.lastUpdated}</span>
                </div>

                <div className="p-4 rounded-xl border bg-neutral-50 text-center">
                  <span className="text-[10px] text-neutral-400 font-bold block font-mono">RISK GRADING INDEX</span>
                  <span className="text-sm font-bold text-neutral-850 block mt-1.5">LOW RISK</span>
                  <span className="text-[10px] text-neutral-500 block mt-1">Calculated score: 14 / 100</span>
                </div>

                <div className="p-4 rounded-xl border bg-neutral-50 text-center">
                  <span className="text-[10px] text-neutral-400 font-bold block font-mono">FACILITIES GRANTED</span>
                  <span className="text-sm font-bold text-primary-850 block mt-1.5">{activeCustomer.activeFacilitiesCount} Active Loans</span>
                  <span className="text-[10px] text-neutral-500 block mt-1">Last sign-off: May 2026</span>
                </div>
              </div>

              {/* History list for this customer */}
              <div className="space-y-3">
                <h3 className="font-bold text-neutral-900 text-sm">Linked Documents & Attributed forms</h3>
                <div className="p-3 bg-neutral-100 rounded border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary-850" />
                    <span className="font-bold">National ID Card verification document checks</span>
                  </div>
                  <span className="text-[10px] font-bold text-success-700 uppercase">Passed</span>
                </div>
                <div className="p-3 bg-neutral-100 rounded border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary-850" />
                    <span className="font-bold">Trade License Premise Registration file</span>
                  </div>
                  <span className="text-[10px] font-bold text-warning-700 uppercase animate-pulse">Pending Review</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* ROUTE 2: DOC-01 - DOCUMENTS LIBRARY SEARCHABLE ARCHIVE */}
      {activeRoute === "/documents" && (
        <div className="space-y-6 animate-fade-in">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900 font-sans">
              Documents Library
            </h1>
            <p className="text-neutral-500 mt-1">
              Searchable repository of legal assets on file. Extractable text accessible via AI OCR models.
            </p>
          </div>

          <div className="bg-white border border-neutral-300 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-neutral-50/50">
            <div className="flex items-center gap-2 bg-white border border-neutral-300 px-3 py-1.5 rounded-lg w-full sm:max-w-xs shadow-3xs">
              <Search className="w-4 h-4 text-neutral-400" />
              <input 
                type="text" 
                placeholder="Full-text lookup OCR content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none text-xs focus:outline-none w-full"
              />
            </div>
            
            <button 
              onClick={() => showToast("Adding Doc", "Demand for document upload triggered successfully.", "info")}
              className="px-4 py-2 bg-primary-700 hover:bg-primary-500 text-white font-bold rounded-lg text-xs"
            >
              UPLOAD NEW FILE
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {documents
              .filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.type.toLowerCase().includes(searchQuery.toLowerCase()))
              .map(doc => (
                <div 
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className="bg-white border rounded-xl p-4 hover:border-primary-500 hover:shadow-2xs cursor-pointer transition-all flex flex-col justify-between h-[160px]"
                >
                  <div className="flex items-start justify-between">
                    <div className="p-2 rounded bg-primary-100 text-primary-850">
                      <FolderOpen className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] text-neutral-400 font-bold font-mono">{doc.linkedEntityId}</span>
                  </div>

                  <div className="mt-2 text-left">
                    <p className="font-extrabold text-neutral-850 truncate">{doc.name}</p>
                    <p className="text-[10px] text-neutral-500 mt-0.5">{doc.type} • {doc.fileSize}</p>
                  </div>

                  <div className="border-t border-neutral-100 pt-2.5 flex items-center justify-between text-[10px] font-bold">
                    <span className="text-success-800">Checked: {doc.aiStatus}</span>
                    <span className="text-primary-800 flex items-center gap-1">Open PDF <Eye className="w-3.5 h-3.5" /></span>
                  </div>
                </div>
              ))}
          </div>

          {/* Quick full-screen model lightbox trigger simulation */}
          {selectedDoc && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in bg-black/60 backdrop-blur-3xs text-xs">
              <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="font-bold text-neutral-900 text-sm">{selectedDoc.name} OCR Details</h3>
                  <button onClick={() => setSelectedDoc(null)} className="p-1 rounded hover:bg-neutral-100 text-neutral-500">
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <span className="text-neutral-400 block font-semibold text-[9px] uppercase">Metadata information:</span>
                    <p className="font-bold text-neutral-800">{selectedDoc.type} file ({selectedDoc.fileSize}) uploaded under {selectedDoc.uploadDate}.</p>
                  </div>

                  <div className="space-y-1.5 p-3.5 bg-neutral-50 border rounded font-mono text-[10px] leading-relaxed text-neutral-600 max-h-[160px] overflow-y-auto">
                    <p className="font-bold text-primary-900 uppercase text-[9px] mb-1">Extracted OCR Text Sample:</p>
                    {selectedDoc.ocrTextSample || "No text sample computed by OCR model."}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ROUTE 3: AUDIT-01 - IMMUTABLE SECURITY AUDIT TRAIL TIMELINE (PAGE 52-53 SPECIFICATION) */}
      {activeRoute === "/audit" && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900 font-sans">
                Immutable Audit Trail
              </h1>
              <p className="text-neutral-500 mt-1">
                Tamper-proof chronological log record of all user, API, and automatic AI-checking actions.
              </p>
            </div>
            
            <div className="bg-success-100 border border-success-300 text-success-800 px-4 py-2 rounded-lg flex items-center gap-2 font-bold shadow-3xs">
              <ShieldCheck className="w-5 h-5 text-success-700" />
              <div>
                <p className="leading-none text-xs">Chain Integrity Verified</p>
                <p className="text-[10px] text-success-750 font-normal mt-1 leading-none">Security seal code active</p>
              </div>
            </div>
          </div>

          <div className="bg-white border rounded-xl overflow-hidden shadow-xs">
            <div className="p-4 border-b bg-neutral-50/50 flex items-center justify-between font-bold text-neutral-850">
              <span>Security Event logs timeline</span>
              <button 
                onClick={() => showToast("Database Exported", "Immutably signed audit spreadsheet generated.", "success")}
                className="px-3 py-1.5 bg-white border rounded hover:bg-neutral-150 transition-colors text-xs font-semibold"
              >
                Export immutable PDF / spreadsheet
              </button>
            </div>

            <div className="divide-y divide-neutral-200">
              {auditLogs.map(log => (
                <div key={log.id} className="p-4 hover:bg-neutral-50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-bold text-neutral-400 font-mono tracking-tight">{log.timestamp}</span>
                      <span className="bg-neutral-100 px-2 py-0.5 rounded font-bold text-neutral-600 uppercase text-[9px] tracking-wider font-mono">
                        {log.entityType}
                      </span>
                      <p className="font-extrabold text-neutral-805">{log.action}</p>
                    </div>

                    <div className="flex items-center gap-3 text-neutral-500">
                      <span className="text-[11px]">Actor: <span className="font-semibold text-neutral-800">{log.actorName}</span> ({log.actorRole})</span>
                      <span className="font-mono text-[10px] bg-neutral-150 px-1 py-0.5 rounded">ID: {log.id}</span>
                    </div>
                  </div>

                  <p className="text-neutral-500 mt-1.5 pl-0 md:pl-28 leading-relaxed max-w-4xl text-[11px]">
                    {log.context}
                  </p>

                  {/* display properties change diff box (before/after) if applicable - page 52 specification */}
                  {log.changes && log.changes.length > 0 && (
                    <div className="mt-3 pl-0 md:pl-28 max-w-xl">
                      <div className="bg-neutral-100 p-3 rounded border font-mono text-[9px] grid grid-cols-3 gap-2">
                        <div>
                          <span className="font-bold text-neutral-500 uppercase block text-[8px]">Modified Parameter:</span>
                          <span className="text-neutral-800">{log.changes[0].field}</span>
                        </div>
                        <div>
                          <span className="font-bold text-neutral-500 uppercase block text-[8px]">Value Before:</span>
                          <span className="text-danger-700 strike-through">{log.changes[0].before}</span>
                        </div>
                        <div>
                          <span className="font-bold text-neutral-500 uppercase block text-[8px]">Value After:</span>
                          <span className="text-success-700 font-bold">{log.changes[0].after}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ROUTE 4: REPORT-01 - REPORTS ARCHIVE TABLE */}
      {activeRoute === "/reports" && (
        <div className="space-y-6 animate-fade-in shadow-3xs p-6 bg-white rounded-xl border border-neutral-300">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-neutral-900 font-sans">
              Reports Archive
            </h1>
            <p className="text-neutral-500 mt-1">
              Bangladesh Bank mandated compliance report generators and credit risk scoring summaries.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b bg-neutral-50 text-neutral-450 text-[10px] uppercase font-mono">
                  <th className="p-4">Report Key</th>
                  <th className="p-4">Template Title</th>
                  <th className="p-4">Covered Period</th>
                  <th className="p-4">Author</th>
                  <th className="p-4">Formats</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-neutral-700">
                {reports.map(r => (
                  <tr key={r.id} className="hover:bg-neutral-50">
                    <td className="p-4 font-mono font-bold text-neutral-800">{r.id}</td>
                    <td className="p-4 font-bold text-neutral-900">{r.title}</td>
                    <td className="p-4 font-semibold text-neutral-500">{r.periodCovered}</td>
                    <td className="p-4 font-medium">{r.generatedBy}</td>
                    <td className="p-4 font-mono font-bold text-primary-850">{r.format} ({r.size})</td>
                    <td className="p-4">
                      <button 
                        onClick={() => showToast("Downloading file", `Downloading ${r.title} format ${r.format}...`, "success")}
                        className="px-2.5 py-1 bg-white border hover:bg-neutral-100 rounded text-neutral-800 font-bold"
                      >
                        Download Files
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
  );
};
