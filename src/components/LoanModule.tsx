import React, { useState } from "react";
import { useApp } from "../store";
import { LoanApplication, LoanStage, LoanType, Customer } from "../types";
import { 
  Plus, 
  Search, 
  ArrowLeft,
  ArrowRight,
  Sliders, 
  KanbanSquare, 
  Table2, 
  MoreVertical, 
  Check, 
  X, 
  AlertTriangle, 
  CheckCircle,
  FileCheck,
  UserCheck,
  Building,
  HelpCircle,
  Clock,
  Lock,
  Unlock,
  MessageSquare,
  ChevronDown
} from "lucide-react";

export const LoanModule: React.FC = () => {
  const { 
    loans, 
    setLoans, 
    customers, 
    currentUser, 
    addAudit, 
    showToast,
    documents
  } = useApp();

  const [viewMode, setViewMode] = useState<"list" | "kanban" | "wizard" | "detail">("list");
  const [activeStageFilter, setActiveStageFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLoan, setSelectedLoan] = useState<LoanApplication | null>(null);
  
  // Create application wizard local states
  const [wizardStep, setWizardStep] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [selectedPurpose, setSelectedPurpose] = useState("");
  const [loanAmount, setLoanAmount] = useState("15000000"); // Standard BDT default
  const [loanTerm, setLoanTerm] = useState("36");
  
  // Send back modal local states
  const [sendBackModalOpen, setSendBackModalOpen] = useState(false);
  const [sendBackMessage, setSendBackMessage] = useState("");
  const [flaggedFields, setFlaggedFields] = useState<string[]>([]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSendBackModalOpen(false);
      }
    };
    if (sendBackModalOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [sendBackModalOpen]);

  // Detailed view local tabs
  const [loanDetailTab, setLoanDetailTab] = useState<"form" | "analysis" | "docs" | "timeline" | "comms">("form");

  const stages: LoanStage[] = ["Submitted", "Doc Review", "Credit Analysis", "Approval", "Disbursed", "Declined"];

  const handleStageFilter = (stage: string) => {
    setActiveStageFilter(stage);
  };

  const getLoanTypeBadgeStyle = (type: LoanType) => {
    switch (type) {
      case "Sustainable": return "bg-emerald-100 text-emerald-800 border border-emerald-300";
      case "WC": return "bg-blue-100 text-blue-800 border border-blue-300";
      case "Term": return "bg-purple-100 text-purple-800 border border-purple-300";
      case "Trade": return "bg-teal-100 text-teal-800 border border-teal-300";
      case "Consumer": return "bg-green-100 text-green-800 border border-green-300";
      default: return "bg-neutral-100 text-neutral-800 border border-neutral-300";
    }
  };

  // Drag and drop / Stage Swapping simulation
  const handleMoveStage = (loanId: string, newStage: LoanStage) => {
    setLoans(prev => prev.map(l => {
      if (l.id === loanId) {
        addAudit(
          "Modify Loan Stage",
          "Loan",
          l.id,
          l.customerName,
          `Shifted application stage status from ${l.status} to ${newStage} dynamically.`
        );
        return { ...l, status: newStage, lastUpdated: new Date().toISOString().split("T")[0] };
      }
      return l;
    }));
    showToast("Stage Updated", `Application moved to ${newStage}.`, "success");
  };

  const handleStartNewLoan = () => {
    setViewMode("wizard");
    setWizardStep(1);
    setSelectedCustomer(null);
    setSelectedPurpose("");
  };

  const handleCreateApplication = () => {
    if (!selectedCustomer) return;

    const newLoan: LoanApplication = {
      id: `LN-2026-0${Math.floor(100 + Math.random() * 900)}`,
      customerId: selectedCustomer.id,
      customerName: selectedCustomer.name,
      loanType: "Sustainable",
      specificProduct: "Green Finance Refinance Solar Scheme",
      amount: parseInt(loanAmount),
      status: "Submitted",
      crgGrade: "GD",
      daysPending: 1,
      assignedTo: currentUser.name,
      createdDate: new Date().toISOString().split("T")[0],
      lastUpdated: new Date().toISOString().split("T")[0],
      purpose: selectedPurpose || "Installing green solar grid systems on factory roofs.",
      tenureMonths: parseInt(loanTerm),
      interestRate: 6.0,
      aiFlag: "green",
      hasSlaBreach: false,
      isSustainable: true,
      isWomenEntrepreneur: selectedCustomer.cmsmeCluster === "Women Entrepreneur",
      formFields: {
        businessAddress: { bankValue: selectedCustomer.address || "Dhaka CEPZ", customerValue: selectedCustomer.address || "Dhaka CEPZ", attribution: "system", locked: true },
        annualRevenue: { bankValue: 24000000, customerValue: 24000000, attribution: "customer", locked: false },
        paidUpCapital: { bankValue: 5000000, customerValue: 5000000, attribution: "system", locked: true },
        tradeLicenseNo: { bankValue: "TL-REG-9402", customerValue: "TL-REG-9402", attribution: "bank", locked: false }
      }
    };

    setLoans(prev => [newLoan, ...prev]);
    showToast("Loan File Compiled", `Application ${newLoan.id} lodged under status 'Submitted'.`, "success");
    addAudit("Create Loan Application", "Loan", newLoan.id, newLoan.customerName, `Form LF-15 submitted for BDT ${newLoan.amount} under RM ${currentUser.name}.`);
    setViewMode("list");
  };

  const filteredLoans = loans.filter(l => {
    if (activeStageFilter !== "All" && l.status !== activeStageFilter) return false;
    return l.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || 
           l.id.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="p-6 max-w-[1600px] mx-auto animate-fade-in space-y-6 text-xs">
      
      {/* 1. MAIN PIPELINE DASHBOARD LOBBY */}
      {viewMode === "list" && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900 font-sans">
                eLoan Facility Pipeline
              </h1>
              <p className="text-[13px] text-neutral-500 mt-1">
                Automated credit risk evaluations, CRG scoring matrices, and circular approvals logs.
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Kanban Toggle */}
              <div className="flex items-center bg-white border border-neutral-300 rounded-lg p-0.5 shadow-3xs">
                <button 
                  onClick={() => setViewMode("list")}
                  className="p-1 px-3 rounded hover:bg-neutral-100 flex items-center gap-1 bg-neutral-150 font-bold"
                  title="List View"
                >
                  <Table2 className="w-4 h-4 text-primary-900" />
                  <span>List</span>
                </button>
                <button 
                  onClick={() => setViewMode("kanban")}
                  className="p-1 px-3 rounded hover:bg-neutral-100 flex items-center gap-1 font-bold text-neutral-600"
                  title="Kanban Board"
                >
                  <KanbanSquare className="w-4 h-4" />
                  <span>Kanban</span>
                </button>
              </div>

              <button 
                id="btn-create-loan"
                onClick={handleStartNewLoan}
                className="px-4 py-2 h-10 bg-primary-700 hover:bg-primary-500 text-white rounded-lg font-bold tracking-wider flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
                NEW FACILITY FILE
              </button>
            </div>
          </div>

          {/* Pipeline Summary Strip (counts per stage) */}
          <div className="bg-white border text-center border-neutral-300 rounded-xl p-2.5 flex items-center justify-between gap-1 overflow-x-auto text-[10px] font-bold tracking-wide text-neutral-500 shadow-3xs">
            {(["All", ...stages] as const).map(stg => {
              const count = stg === "All" ? loans.length : loans.filter(l => l.status === stg).length;
              const isSelected = activeStageFilter === stg;
              return (
                <div 
                  key={stg}
                  onClick={() => handleStageFilter(stg)}
                  className={`flex-1 min-w-[110px] p-2.5 rounded-lg border cursor-pointer hover:bg-neutral-50 transition-all
                    ${isSelected ? "bg-primary-100/50 border-primary-705 text-primary-900 shadow-3xs" : "border-transparent"}`}
                >
                  <p className="uppercase text-[9px] text-neutral-450 leading-none">{stg}</p>
                  <p className="text-sm font-black text-neutral-900 font-mono mt-1">{count}</p>
                </div>
              );
            })}
          </div>

          {/* Table list */}
          <div className="bg-white border border-neutral-300 rounded-xl overflow-hidden shadow-xs">
            <div className="p-4 border-b border-neutral-300 flex items-center gap-2 bg-neutral-50/50">
              <div className="flex items-center gap-2 bg-white border border-neutral-300 px-3 py-1.5 rounded-lg w-full sm:max-w-xs shadow-3xs">
                <Search className="w-4 h-4 text-neutral-400" />
                <input 
                  type="text" 
                  placeholder="Search by ID or customer..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none text-xs focus:outline-none placeholder-neutral-400 text-neutral-805 w-full"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-neutral-300 bg-neutral-50/50 font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                    <th className="p-4">Application ID</th>
                    <th className="p-4">Customer Name</th>
                    <th className="p-4">Type</th>
                    <th className="p-4">BDT Amount</th>
                    <th className="p-4">SLA Clock</th>
                    <th className="p-4">CRG Grade</th>
                    <th className="p-4">AI Flag</th>
                    <th className="p-4">Current Stage</th>
                    <th className="p-4 text-right">Review Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {filteredLoans.map(l => (
                    <tr 
                      key={l.id} 
                      onClick={() => { setSelectedLoan(l); setViewMode("detail"); }}
                      className="hover:bg-primary-100/30 transition-colors cursor-pointer"
                    >
                      <td className="p-4 font-mono font-bold text-neutral-800">{l.id}</td>
                      <td className="p-4 font-bold text-neutral-900">{l.customerName}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${getLoanTypeBadgeStyle(l.loanType)}`}>
                          {l.loanType}
                        </span>
                      </td>
                      <td className="p-4 font-mono font-bold text-neutral-800">
                        {(l.amount / 10000000).toFixed(2)} Crore
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 font-semibold
                          ${l.hasSlaBreach ? "text-danger-750 animate-pulse" : "text-neutral-500"}`}>
                          <Clock className="w-3.5 h-3.5" />
                          {l.daysPending} days {l.hasSlaBreach && "(SLA Breach)"}
                        </span>
                      </td>
                      <td className="p-4 font-mono">
                        <span className="bg-neutral-100 px-2 py-0.5 font-bold rounded text-neutral-700">
                          {l.crgGrade}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`inline-block w-2.5 h-2.5 rounded-full
                          ${l.aiFlag === "green" ? "bg-success-700" : ""}
                          ${l.aiFlag === "amber" ? "bg-warning-700" : ""}
                          ${l.aiFlag === "red" ? "bg-danger-700 animate-pulse" : ""}
                        `} title={`AI Audit status: ${l.aiFlag}`} />
                      </td>
                      <td className="p-4">
                        <span className="bg-primary-100 text-primary-850 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[9px]">
                          {l.status}
                        </span>
                      </td>
                      <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <select 
                          value={l.status}
                          onChange={(e) => handleMoveStage(l.id, e.target.value as LoanStage)}
                          className="px-2 py-1 bg-white border border-neutral-300 rounded text-[11px] font-bold text-neutral-700 focus:outline-none"
                        >
                          {stages.map(s => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. KANBAN BOARD VIEW (PAGE 33 SPECIFICATION) */}
      {viewMode === "kanban" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h2 className="text-xl font-black text-neutral-900">Draggable Credit Stages Layout</h2>
              <p className="text-neutral-500 mt-1">SWAP stages seamlessly with click interactions and compliance checks.</p>
            </div>
            
            <button 
              onClick={() => setViewMode("list")}
              className="px-4 py-2 border rounded-lg hover:bg-neutral-150 flex items-center gap-1 bg-white font-bold"
            >
              <Table2 className="w-4 h-4" />
              Switch back to List
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-start overflow-x-auto pb-4">
            {stages.map(stage => {
              const list = loans.filter(l => l.status === stage);
              return (
                <div key={stage} className="bg-neutral-50 border border-neutral-300 rounded-xl p-3 space-y-3 min-w-[220px]">
                  <div className="flex items-center justify-between border-b border-neutral-300 pb-2">
                    <span className="font-extrabold text-[10px] text-neutral-500 uppercase font-mono">{stage}</span>
                    <span className="bg-neutral-200 text-neutral-800 font-bold px-1.5 py-0.5 rounded-full text-[10px]">
                      {list.length}
                    </span>
                  </div>

                  <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                    {list.length === 0 ? (
                      <div className="p-6 border border-dashed rounded text-center text-neutral-400">
                        No files in stage
                      </div>
                    ) : (
                      list.map(l => (
                        <div 
                          key={l.id}
                          className="bg-white border hover:border-primary-500 rounded-lg p-3 hover:shadow-2xs transition-all relative space-y-2"
                        >
                          <div className="flex justify-between items-start gap-1">
                            <p className="font-bold text-neutral-800 leading-snug">{l.customerName}</p>
                            <span className={`w-2 h-2 rounded-full flex-shrink-0
                              ${l.aiFlag === "green" ? "bg-success-700" : ""}
                              ${l.aiFlag === "amber" ? "bg-warning-700" : ""}
                              ${l.aiFlag === "red" ? "bg-danger-700 animate-pulse" : ""}
                            `} />
                          </div>

                          <span className={`inline-block py-0.5 px-2.5 rounded text-[8px] font-bold uppercase ${getLoanTypeBadgeStyle(l.loanType)}`}>
                            {l.loanType}
                          </span>

                          <div className="flex justify-between items-center text-[10px] border-t border-neutral-100 pt-2 font-mono">
                            <span className="font-bold text-neutral-900">{(l.amount/10000000).toFixed(1)} Cr</span>
                            <span className="text-neutral-400">{l.id}</span>
                          </div>

                          {/* Quick swap action for mobile simulator convenience */}
                          <div className="flex gap-1 border-t pt-1.5 justify-end">
                            <button 
                              onClick={() => { setSelectedLoan(l); setViewMode("detail"); }}
                              className="text-[10px] font-bold text-primary-850 hover:underline"
                            >
                              Detailed Audit
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. LOAN CREATION WIZARD (LOAN-02 PAGE 35-36 SPECIFICATION) */}
      {viewMode === "wizard" && (
        <div className="bg-white border rounded-xl shadow-md overflow-hidden max-w-4xl mx-auto">
          {/* Header */}
          <div className="p-4 bg-neutral-50 border-b flex items-center justify-between">
            <div>
              <p className="text-[10px] font-mono font-bold text-neutral-400">LOAN-02 SCHEMES WIZARD</p>
              <h3 className="text-sm font-bold text-neutral-850">Assemble Loan Application Profile</h3>
            </div>
            <button onClick={() => setViewMode("list")} className="p-1 rounded-full hover:bg-neutral-200">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-8 space-y-6">
            
            {/* Step 1: Client lookup check */}
            {wizardStep === 1 && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-extrabold text-neutral-900">Choose Customer of matching profile:</h4>
                  <p className="text-neutral-500 mt-1">Only directory records under status 'KYC Complete' are eligible for credit advances.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                  {customers.map(c => {
                    const isSelectable = c.kycStatus === "Complete";
                    const isSelected = selectedCustomer?.id === c.id;
                    return (
                      <div 
                        key={c.id}
                        onClick={() => isSelectable && setSelectedCustomer(c)}
                        className={`p-4 rounded-xl border flex items-center gap-3 transition-all
                          ${!isSelectable ? "bg-neutral-100 border-neutral-200 opacity-50 cursor-not-allowed" : "cursor-pointer"}
                          ${isSelected ? "border-primary-700 bg-primary-100/35 ring-2 ring-primary-700/20" : "bg-white hover:border-primary-500 hover:shadow-2xs"}
                        `}
                      >
                        <img src={c.avatar} alt="logo" className="w-10 h-10 rounded-full object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-neutral-800 truncate">{c.name}</p>
                          <p className="text-[10px] text-neutral-500 truncate">{c.id} • {c.entityType}</p>
                          <p className={`text-[9px] font-bold mt-1 inline-block uppercase tracking-wider px-1 rounded
                            ${isSelectable ? "text-success-800 bg-success-100" : "text-neutral-500 bg-neutral-200"}`}>
                            KYC: {c.kycStatus}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Facility objectives */}
            {wizardStep === 2 && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-extrabold text-neutral-900">Define Facility Goal parameters:</h4>
                  <p className="text-neutral-550 mt-1">Select the operational goal of the requested loan to determine interest rates guidelines.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    "Working capital for regular materials procurement",
                    "Eco-friendly solar green installation refinance scheme",
                    "Factory automation technology assets procurement",
                    "Special export pre-shipment letters of credit"
                  ].map(pur => (
                    <div 
                      key={pur}
                      onClick={() => setSelectedPurpose(pur)}
                      className={`p-4 rounded-xl border h-28 flex flex-col justify-between cursor-pointer transition-all
                        ${selectedPurpose === pur 
                          ? "border-primary-700 bg-primary-100/30 ring-2 ring-primary-700/20" 
                          : "bg-white hover:border-primary-500 hover:shadow-2xs"
                        }`}
                    >
                      <Building className="w-5 h-5 text-primary-850" />
                      <p className="font-bold text-neutral-800 text-[11px] leading-tight mt-1">{pur}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Specific parameters setup */}
            {wizardStep === 3 && (
              <div className="space-y-4 max-w-sm bg-neutral-50 p-6 border rounded-xl">
                <h4 className="text-sm font-bold text-neutral-900">Configure Amount and Tenure BDT:</h4>
                
                <div className="space-y-3">
                  <div>
                    <label className="font-bold text-neutral-700 block mb-1">BDT Amount:</label>
                    <input 
                      type="number" 
                      value={loanAmount} 
                      onChange={(e) => setLoanAmount(e.target.value)} 
                      className="w-full h-10 px-3 border rounded text-xs font-mono" 
                    />
                    <span className="text-[10px] text-neutral-500 block mt-1">
                      Equivalent to BDT {(parseInt(loanAmount)/10000000 || 0).toFixed(2)} Crore / {(parseInt(loanAmount)/100000 || 0).toFixed(0)} Lakh
                    </span>
                  </div>

                  <div>
                    <label className="font-bold text-neutral-700 block mb-1">Duration Tenure (Months):</label>
                    <select 
                      value={loanTerm} 
                      onChange={(e) => setLoanTerm(e.target.value)} 
                      className="w-full h-10 px-3 border rounded text-xs"
                    >
                      <option value="12">12 Months (1 Year)</option>
                      <option value="24">24 Months (2 Years)</option>
                      <option value="36">36 Months (3 Years)</option>
                      <option value="60">60 Months (5 Years)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Footer */}
          <div className="p-4 bg-neutral-50 border-t flex justify-between">
            <button 
              disabled={wizardStep === 1}
              onClick={() => setWizardStep(prev => prev - 1)}
              className="px-4 py-2 border rounded font-semibold text-neutral-600 disabled:opacity-50"
            >
              Previous
            </button>

            {wizardStep < 3 ? (
              <button 
                disabled={wizardStep === 1 && !selectedCustomer}
                onClick={() => setWizardStep(prev => prev + 1)}
                className="px-4 py-2 bg-primary-700 hover:bg-primary-500 text-white font-bold rounded flex items-center gap-1"
              >
                Next Step
              </button>
            ) : (
              <button 
                onClick={handleCreateApplication}
                className="px-5 py-2 bg-success-700 hover:bg-success-800 text-white font-bold rounded"
              >
                Launch Facility Application profile
              </button>
            )}
          </div>
        </div>
      )}

      {/* 4. ACTIVE LOAN AUDIT SHEET (LOAN-03 PAGE 38-40 SPECIFICATION) */}
      {viewMode === "detail" && selectedLoan && (
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b pb-4">
            <button 
              onClick={() => setViewMode("list")}
              className="px-3 py-1.5 border rounded-lg bg-white hover:bg-neutral-100 font-bold text-neutral-750 flex items-center gap-1.5 transition"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Facility list
            </button>
            <span className="font-mono text-neutral-500 font-bold">LOAN AUDIT PANEL: {selectedLoan.id}</span>
          </div>

          <div className="bg-white border border-neutral-300 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="bg-primary-100 text-primary-850 px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wide block uppercase w-fit mb-1.5">
                  Assigned workspace: {selectedLoan.assignedTo}
                </span>
                <h2 className="text-lg md:text-xl font-black text-neutral-900">
                  {selectedLoan.customerName} - {selectedLoan.specificProduct}
                </h2>
                <p className="text-xs text-neutral-500 mt-1">Applicant Reference AC: {selectedLoan.customerId} • Purpose: {selectedLoan.purpose}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-bold bg-neutral-100 px-3 py-1.5 rounded font-mono border text-neutral-700">
                  Grade: {selectedLoan.crgGrade}
                </span>
                {/* Stage Decision status panels */}
                <select 
                  value={selectedLoan.status} 
                  onChange={(e) => handleMoveStage(selectedLoan.id, e.target.value as LoanStage)}
                  className="px-3 py-2 bg-primary-700 text-white font-bold border border-primary-800 rounded-lg text-xs hover:bg-primary-500 cursor-pointer"
                >
                  {stages.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Sub navigation tabs */}
            <div className="flex border-b border-neutral-300 text-neutral-500 font-semibold gap-1 text-[11px] bg-neutral-50 p-1 rounded-lg">
              {(["form", "analysis", "docs", "timeline", "comms"] as const).map(tab => {
                const isActive = loanDetailTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setLoanDetailTab(tab)}
                    className={`px-4 py-2 rounded-md transition-all uppercase tracking-wider
                      ${isActive 
                        ? "bg-white text-primary-850 font-bold shadow-3xs" 
                        : "hover:text-neutral-800 hover:bg-white/40"
                      }`}
                  >
                    {tab === "form" ? "Form Attribution" : tab === "analysis" ? "Ratio Scorecard" : tab === "docs" ? "Documents checklists" : tab === "timeline" ? "Approval logs" : "Chat log"}
                  </button>
                );
              })}
            </div>

            {/* TAB CONTENTS 1: Application Form dual input conflict resolution */}
            {loanDetailTab === "form" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between bg-amber-100/40 border border-amber-300 p-4 rounded-xl text-neutral-800">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-warning-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Dual Input Discrepancies Check (Form LF-15)</p>
                      <p className="text-[11px] text-neutral-600">The system matched client-side entries against Bank Officer auditing registers. Click resolve on matching parameters.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSendBackModalOpen(true)}
                    className="px-3.5 py-1.5 bg-warning-700 hover:bg-warning-800 text-white rounded text-xs font-bold transition-all"
                  >
                    SEND BACK FOR CORRECTION
                  </button>
                </div>

                {/* Fields details with individual attribution borders */}
                <div className="space-y-4">
                  
                  {/* Field 1: Business premises address */}
                  <div className="p-4 bg-white border border-neutral-300 rounded-xl space-y-3 relative group">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold font-mono text-indigo-700 uppercase tracking-widest">Premises Address</span>
                      <span className="text-[9px] font-bold text-success-800 bg-success-100 px-1.5 py-0.5 rounded border border-success-200">System verified match</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-neutral-50/50 border-l-4 border-indigo-700 rounded-r">
                        <span className="text-[9px] text-neutral-400 block font-semibold uppercase">Client-entered Value:</span>
                        <span className="font-bold text-neutral-800">{selectedLoan.formFields.businessAddress.customerValue}</span>
                      </div>
                      <div className="p-3 bg-neutral-50/50 border-l-4 border-emerald-700 rounded-r">
                        <span className="text-[9px] text-neutral-400 block font-semibold uppercase">Bank Officer-entered Value:</span>
                        <span className="font-bold text-neutral-800">{selectedLoan.formFields.businessAddress.bankValue}</span>
                      </div>
                    </div>
                  </div>

                  {/* Field 2: Annual Revenue (Warning Discrepancy) */}
                  <div className="p-4 bg-neutral-50 border-2 border-warning-300 rounded-xl space-y-3 relative">
                    <div className="absolute top-2.5 right-4 flex gap-1.5">
                      <button 
                        onClick={() => {
                          showToast("Resolved", "Used Guest Customer input value for annual ledger report.", "success");
                        }}
                        className="px-2 py-0.5 rounded bg-white hover:bg-neutral-100 border text-[10px] font-bold text-primary-900 shadow-3xs"
                      >
                        Use Customer Value
                      </button>
                      <button 
                        onClick={() => {
                          showToast("Resolved", "Corporate statement values updated manually.", "success");
                        }}
                        className="px-2 py-0.5 rounded bg-white hover:bg-neutral-100 border text-[10px] font-bold text-primary-900 shadow-3xs"
                      >
                        Use Bank Value
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-warning-800">
                      <AlertTriangle className="w-4 h-4 text-warning-700" />
                      <span className="font-bold">Anomalous entries: difference in Revenue value detected.</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <div className="p-3 bg-white border-l-4 border-indigo-700 rounded">
                        <span className="text-[9px] text-neutral-400 block uppercase">Client-entered Value:</span>
                        <span className="font-bold text-neutral-80s font-mono">BDT {(selectedLoan.formFields.annualRevenue.customerValue/100000).toFixed(0)} Lakh (4.5 Crore)</span>
                      </div>
                      <div className="p-3 bg-white border-l-4 border-amber-700 rounded animate-pulse">
                        <span className="text-[9px] text-amber-700 block uppercase font-bold">AI OCR Extracted:</span>
                        <span className="font-bold text-amber-850 font-mono">BDT 45 Crore (from Audited Statement pg. 4)</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* TAB CONTENTS 2: Credit analysis, financials, CRG Scorecard */}
            {loanDetailTab === "analysis" && (
              <div className="space-y-6">
                <div className="bg-neutral-50 border p-6 rounded-xl space-y-4">
                  <h3 className="font-bold text-neutral-900 text-sm">Automated credit Scoring Ratios (CRG Core Model)</h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 border rounded-lg text-center">
                      <span className="text-[10px] font-bold text-neutral-400 block mb-1">CURRENT RATIO</span>
                      <span className="text-xl font-bold font-mono text-neutral-800">1.82</span>
                      <span className="text-[10px] text-success-700 block mt-1">✓ Benchmark: &gt; 1.5</span>
                    </div>

                    <div className="bg-white p-4 border rounded-lg text-center">
                      <span className="text-[10px] font-bold text-neutral-400 block mb-1">DEBT-TO-EQUITY</span>
                      <span className="text-xl font-bold font-mono text-neutral-800">1.25</span>
                      <span className="text-[10px] text-success-700 block mt-1">✓ Benchmark: &lt; 2.5</span>
                    </div>

                    <div className="bg-white p-4 border rounded-lg text-center animate-pulse">
                      <span className="text-[10px] font-bold text-danger-700 block mb-1">DSCR RATIO</span>
                      <span className="text-xl font-bold font-mono text-danger-750">1.05</span>
                      <span className="text-[10px] text-danger-700 block mt-1">⚠ Low debt-covering safety margin</span>
                    </div>

                    <div className="bg-white p-4 border rounded-lg text-center">
                      <span className="text-[10px] font-bold text-neutral-400 block mb-1">CRG SCORE</span>
                      <span className="text-xl font-bold font-mono text-primary-800">71 / 100</span>
                      <span className="text-[10px] text-neutral-405 block mt-1">Status Grade: GD</span>
                    </div>
                  </div>

                  <div className="p-4 bg-primary-100/30 border border-primary-300 rounded-lg space-y-2">
                    <p className="font-bold text-primary-900 flex items-center gap-1"><CheckCircle className="w-4 h-4 text-primary-800" /> AI Refinance recommendation logic:</p>
                    <p className="text-[11px] text-neutral-700 leading-relaxed">"Based on sustainable solar irriga project framework, this application is eligible for Bangladesh Bank 5% interest refinance. Net margins will expand by BDT 12 Lakh annually post-install."</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENTS 3: Documents lists */}
            {loanDetailTab === "docs" && (
              <div className="space-y-3">
                <p className="font-bold text-neutral-700 uppercase tracking-wider text-[10px]">Client File checklist index:</p>
                {documents.map((doc, idx) => (
                  <div key={idx} className="p-3 bg-neutral-50 hover:bg-neutral-100 rounded border flex items-center justify-between">
                    <div>
                      <p className="font-bold text-neutral-800">{doc.name}</p>
                      <p className="text-[10px] text-neutral-500">Intelligent status flag: {doc.aiStatus} • uploaded by {doc.uploadedBy}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-success-100 text-success-700 uppercase">{doc.agentStatus}</span>
                  </div>
                ))}
              </div>
            )}

            {/* TAB CONTENTS 4: Audit and stage histories logs */}
            {loanDetailTab === "timeline" && (
              <div className="space-y-4">
                <h3 className="font-bold text-neutral-950 text-sm mb-4">Circular Approval & Stage Sign-offs</h3>
                
                <div className="relative border-l border-neutral-300 pl-6 space-y-4">
                  <div className="relative">
                    <div className="absolute -left-[31px] top-0.5 w-3.5 h-3.5 rounded-full bg-success-700" />
                    <p className="font-bold text-neutral-800 text-[11px]">Submitted for Review under RM Desk</p>
                    <p className="text-[10px] text-neutral-450 mt-0.5">RM: Rafiq Ahmed • Date: 2026-05-29</p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-[31px] top-0.5 w-3.5 h-3.5 rounded-full bg-success-700" />
                    <p className="font-bold text-neutral-800 text-[11px]">Document check complete</p>
                    <p className="text-[10px] text-neutral-455 mt-0.5">Auditor: Sultana Yasmin • Date: 2026-05-30</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENTS 5: Communication panel */}
            {loanDetailTab === "comms" && (
              <div className="space-y-4">
                <div className="p-4 border rounded-xl bg-neutral-50/50 space-y-3 h-48 overflow-y-auto">
                  <div className="p-2.5 rounded bg-white max-w-md border shadow-3xs self-start">
                    <p className="font-bold text-neutral-700 text-[10px]">Client Desk (Desh Garments)</p>
                    <p className="text-neutral-700 leading-snug mt-1">We uploaded the corrected trade certificate file. Please evaluate early review.</p>
                  </div>
                  <div className="p-2.5 rounded bg-primary-100 border border-primary-250 max-w-md shadow-3xs ml-auto">
                    <p className="font-bold text-primary-900 text-[10px]">RM: Rafiq Ahmed</p>
                    <p className="text-neutral-700 leading-snug mt-1">Awesome. Running OCR and consistency algorithm on our legal review terminal now.</p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* 5. DYNAMIC SEND-BACK CORRECTION MODAL (PAGE 39 SPECIFICATION) */}
      {sendBackModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in text-xs">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-3xs" onClick={() => setSendBackModalOpen(false)} />
          
          <div className="relative bg-white rounded-xl shadow-2xl border border-neutral-300 w-full max-w-lg p-6 space-y-4 z-10">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-tight">Send Application back to customer</h3>
              <button onClick={() => setSendBackModalOpen(false)} className="p-1 rounded-hover">
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-neutral-500">Select fields demanding client-side rectifications:</p>
              
              <div className="space-y-1.5 font-semibold text-neutral-700">
                <label className="flex items-center gap-2 cursor-pointer p-2 bg-neutral-50 rounded hover:bg-neutral-100">
                  <input type="checkbox" defaultChecked className="rounded text-primary-700" />
                  <span>Annual Gross Revenue mismatch vs statement</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer p-2 bg-neutral-50 rounded hover:bg-neutral-100">
                  <input type="checkbox" className="rounded text-primary-700" />
                  <span>NID Photo quality (demand clean portrait)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer p-2 bg-neutral-50 rounded hover:bg-neutral-100">
                  <input type="checkbox" defaultChecked className="rounded text-primary-700" />
                  <span>Update trade license register number ID suffix</span>
                </label>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-neutral-600 block">Explanatory Message to Client *</label>
                <textarea 
                  value={sendBackMessage}
                  onChange={(e) => setSendBackMessage(e.target.value)}
                  placeholder="Dear Desh Garments, please upload a clear scanned PDF of trade license and recheck profit & loss entries..."
                  className="w-full h-20 p-2 border rounded resize-none focus:ring-2 focus:ring-primary-700"
                />
              </div>
            </div>

            <div className="pt-4 border-t flex justify-end gap-2">
              <button 
                onClick={() => {
                  setSendBackModalOpen(false);
                  showToast("Correction request sent", "Client files flagged in their workspace lobby.", "warning");
                }}
                className="px-4 py-2 bg-warning-700 hover:bg-warning-800 text-white font-bold rounded"
              >
                Send Correction Demand
              </button>
              <button onClick={() => setSendBackModalOpen(false)} className="px-3.5 py-1.5 border rounded">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
