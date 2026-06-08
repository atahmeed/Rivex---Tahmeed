import React, { useState } from "react";
import { useApp } from "../store";
import { Customer, EntityType, KYCStatus, RiskRating, DocumentItem, CMSMECluster } from "../types";
import { 
  Users, 
  UserPlus, 
  Search, 
  Info, 
  ArrowRight,
  ArrowLeft,
  Check, 
  X, 
  Clock, 
  AlertTriangle, 
  MoreVertical, 
  Eye, 
  Edit, 
  ChartBar, 
  FolderPlus, 
  Download, 
  FileText, 
  Sparkles, 
  CheckCircle,
  FolderOpen,
  Building,
  Hammer
} from "lucide-react";

export const KYCModule: React.FC = () => {
  const { 
    customers, 
    setCustomers, 
    currentUser, 
    addAudit, 
    showToast,
    documents,
    setDocuments,
    setActiveRoute,
    setSelectedCustomerId,
    setSelectedDocId
  } = useApp();

  const [viewMode, setViewMode] = useState<"list" | "wizard" | "detail" | "review">("list");
  const [selectedCust, setSelectedCust] = useState<Customer | null>(null);
  const [wizardStep, setWizardStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  // Local Wizard Forms Temporary states
  const [selectedEntity, setSelectedEntity] = useState<EntityType | null>(null);
  const [nidInput, setNidInput] = useState("");
  const [nidVerified, setNidVerified] = useState(false);
  const [isVerifyingNID, setIsVerifyingNID] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
  const [isAnalyzingDoc, setIsAnalyzingDoc] = useState(false);

  // New Client Fields State
  const [newClientName, setNewClientName] = useState("");
  const [newClientMobile, setNewClientMobile] = useState("");
  const [newClientEmail, setNewClientEmail] = useState("");
  const [newClientAddress, setNewClientAddress] = useState("");

  const handleStartOnboarding = () => {
    setViewMode("wizard");
    setWizardStep(1);
    setSelectedCust(null);
    setSelectedEntity(null);
    setNidInput("");
    setNidVerified(false);
    setUploadedFiles([]);
    setNewClientName("");
    setNewClientMobile("");
    setNewClientEmail("");
    setNewClientAddress("");
  };

  const handleEditCustomer = (c: Customer) => {
    setSelectedCust(c);
    setSelectedEntity(c.entityType);
    setNidInput(c.nidNumber || "");
    setNidVerified(!!c.nidNumber);
    setNewClientName(c.name);
    setNewClientMobile(c.mobile);
    setNewClientEmail(c.email);
    setNewClientAddress(c.address || "");
    
    // Find matching documents in global store
    const clientDocs = documents.filter(d => d.linkedEntityId === c.id).map(d => ({
      name: d.name,
      uploaded: true,
      aiStatus: d.aiStatus,
      size: d.fileSize,
      type: d.type
    }));
    setUploadedFiles(clientDocs);

    // Determine unfinished step dynamically
    let step = 3; // default fallback
    if (c.kycStatus === "Complete" || c.kycStatus === "Pending Review") {
      step = 6;
    } else if (c.kycStatus === "Expired") {
      step = 2; // NID re-verification
    } else if (c.kycStatus === "Rejected") {
      step = 4; // Upload recheck / review
    } else if (c.kycStatus === "In Progress") {
      if (!c.nidNumber) {
        step = 2;
      } else if (!c.address || !c.mobile) {
        step = 3;
      } else if (clientDocs.length === 0) {
        step = 4;
      } else {
        step = 5;
      }
    }
    
    setWizardStep(step);
    setViewMode("wizard");
    
    showToast(
      "Resuming eKYC Profile",
      `Resuming ${c.name} at Step ${step}: ${
        step === 2 ? "NID verification" :
        step === 3 ? "Tax & details form" :
        step === 4 ? "Upload checklist" :
        step === 5 ? "Risk verification" : "Verify & submit"
      }`,
      "info"
    );
  };

  const handleEntitySelect = (entity: EntityType) => {
    setSelectedEntity(entity);
  };

  const formatNIDAndVerify = () => {
    if (nidInput.length < 10) {
      showToast("Invalid NID", "National ID must be 10 or 17 digits long.", "error");
      return;
    }
    setIsVerifyingNID(true);
    setTimeout(() => {
      setIsVerifyingNID(false);
      setNidVerified(true);
      setNewClientName(selectedCust ? selectedCust.name : "Tasnim Rahman");
      setNewClientMobile(selectedCust ? selectedCust.mobile : "+880 1819-224466");
      setNewClientEmail(selectedCust ? selectedCust.email : "tasnim.rahman@gmail.com");
      setNewClientAddress(selectedCust && selectedCust.address ? selectedCust.address : "Block C, Banani Road 11, Dhaka 1213");
      showToast("Identity Verified", "Valid record located in Election Commission database.", "success");
      addAudit("Verify NID API", "Customer", "Pending", selectedCust ? selectedCust.name : "Tasnim Rahman", "Election Commission matching successful.");
    }, 1500);
  };

  const handleFileUpload = (fileName: string) => {
    setIsAnalyzingDoc(true);
    setTimeout(() => {
      setIsAnalyzingDoc(false);
      const newDoc: any = {
        name: fileName,
        uploaded: true,
        aiStatus: "Passed",
        size: "1.2 MB",
        type: "NID Front"
      };
      setUploadedFiles(prev => [...prev, newDoc]);
      showToast("AI Document Audited", `${fileName} processed by OCR model. Quality: Excellent.`, "success");
    }, 1200);
  };

  const handleSubmitOnboarding = () => {
    if (!newClientName || !selectedEntity) return;

    if (selectedCust) {
      // Edit mode: update existing customer
      const updatedCust: Customer = {
        ...selectedCust,
        name: newClientName,
        nidNumber: nidInput,
        mobile: newClientMobile,
        email: newClientEmail,
        entityType: selectedEntity,
        address: newClientAddress,
        kycStatus: "Pending Review", // Submitted for review
        lastUpdated: new Date().toISOString().split("T")[0],
      };

      setCustomers(prev => prev.map(c => c.id === selectedCust.id ? updatedCust : c));
      
      addAudit(
        "Update Customer eKYC",
        "Customer",
        selectedCust.id,
        newClientName,
        `eKYC updated and submitted under RM ${currentUser.name}`
      );
      
      showToast("eKYC Updated", "Customer KYC details have been amended and submitted.", "success");
    } else {
      // Create mode: append new customer
      const newCustomer: Customer = {
        id: `AC-2026-0${Math.floor(100 + Math.random() * 900)}`,
        name: newClientName,
        banglaName: "তাসনিম রহমান",
        nidNumber: nidInput || "89201938291039",
        mobile: newClientMobile || "+880 1912-334455",
        email: newClientEmail || "tasnim@outlook.com",
        entityType: selectedEntity,
        kycStatus: "Pending Review",
        riskRating: "Low",
        assignedRM: currentUser.name,
        branch: currentUser.branch || "Gulshan Branch",
        createdDate: new Date().toISOString().split("T")[0],
        lastUpdated: new Date().toISOString().split("T")[0],
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120",
        gender: "Female",
        dob: "1992-05-14",
        fatherName: "M. A. Rahman",
        motherName: "Sayeeda Rahman",
        address: newClientAddress,
        cmsmeCluster: "Women Entrepreneur",
        totalExposure: 0,
        activeFacilitiesCount: 0
      };

      setCustomers(prev => [newCustomer, ...prev]);
      
      addAudit(
        "Create Customer eKYC",
        "Customer",
        newCustomer.id,
        newCustomer.name,
        `eKYC completed under RM ${currentUser.name} for ${selectedEntity} portfolio.`
      );
      
      showToast("eKYC Submitted", "New account file compiled and routed to Compliance Queue.", "success");
    }
    
    setViewMode("list");
  };

  const handleSelectCustomer = (c: Customer) => {
    setSelectedCust(c);
    setViewMode("detail");
  };

  // Filter list
  const filtered = customers.filter(c => {
    if (statusFilter !== "All" && c.kycStatus !== statusFilter) return false;
    return c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
           c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
           (c.nidNumber && c.nidNumber.includes(searchQuery));
  });

  return (
    <div className="p-6 max-w-[1600px] mx-auto animate-fade-in space-y-6">
      
      {/* 1. LIST VIEW DEFAULT */}
      {viewMode === "list" && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900 font-sans flex items-center gap-2">
                eKYC Accounts Lobby
              </h1>
              <p className="text-xs md:text-sm text-neutral-500 mt-1">
                Real-time Bangladesh Election Commission (EC) integration and automated corporate document audits.
              </p>
            </div>
            <button 
              id="btn-trigger-onboarding"
              onClick={handleStartOnboarding}
              className="px-4 py-2 bg-primary-700 hover:bg-primary-500 text-white rounded-lg text-xs font-bold tracking-wider flex items-center gap-1.5 transition-colors shadow-sm self-start md:self-auto"
            >
              <UserPlus className="w-4 h-4" />
              ONBOARD NEW CLIENT
            </button>
          </div>

          {/* Quick counts strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div onClick={() => setStatusFilter("All")} className="bg-white border border-neutral-300 p-4 rounded-xl cursor-pointer hover:border-primary-500 hover:shadow-2xs transition-all relative">
              <span className="text-[10px] font-bold text-neutral-400 font-mono tracking-wider block mb-1">ALL ACCOUNTS</span>
              <span className="text-2xl font-black text-neutral-900 font-mono">{customers.length + 242}</span>
              <span className="text-[10px] text-neutral-400 block mt-1">Inclusive of active ledger</span>
            </div>
            <div onClick={() => setStatusFilter("Complete")} className="bg-white border border-neutral-300 p-4 rounded-xl cursor-pointer hover:border-primary-500 hover:shadow-2xs transition-all relative">
              <span className="text-[10px] font-bold text-success-700 font-mono tracking-wider block mb-1">COMPLETE</span>
              <span className="text-2xl font-black text-success-700 font-mono">245</span>
              <span className="text-[10px] text-success-700 block mt-1">✓ Passed full automated EC check</span>
            </div>
            <div onClick={() => setStatusFilter("Pending Review")} className="bg-white border border-neutral-300 p-4 rounded-xl cursor-pointer hover:border-primary-500 hover:shadow-2xs transition-all relative">
              <span className="text-[10px] font-bold text-warning-700 font-mono tracking-wider block mb-1">PENDING ACTIONS</span>
              <span className="text-2xl font-black text-warning-700 font-mono">12</span>
              <span className="text-[10px] text-warning-700 block mt-1">⚠ Requires Compliance seal</span>
            </div>
            <div onClick={() => setStatusFilter("In Progress")} className="bg-white border border-neutral-300 p-4 rounded-xl cursor-pointer hover:border-primary-500 hover:shadow-2xs transition-all relative">
              <span className="text-[10px] font-bold text-primary-850 font-mono tracking-wider block mb-1">IN PROGRESS</span>
              <span className="text-2xl font-black text-primary-800 font-mono">38</span>
              <span className="text-[10px] text-neutral-400 block mt-1">Pending document upload</span>
            </div>
          </div>

          {/* Table & filter bar */}
          <div className="bg-white border border-neutral-300 rounded-xl overflow-hidden shadow-xs">
            <div className="p-4 border-b border-neutral-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-neutral-50/50">
              <div className="flex items-center gap-2 bg-white border border-neutral-300 px-3 py-1.5 rounded-lg w-full sm:max-w-xs shadow-3xs">
                <Search className="w-4 h-4 text-neutral-400" />
                <input 
                  type="text" 
                  placeholder="Search by NID, name or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none text-xs focus:outline-none placeholder-neutral-400 text-neutral-800 w-full"
                />
              </div>

              <div className="flex items-center gap-1 text-xs font-semibold text-neutral-700">
                <span className="text-neutral-400 mr-2">Filter KYC:</span>
                {(["All", "Complete", "In Progress", "Pending Review", "Rejected"] as const).map(flt => (
                  <button
                    key={flt}
                    onClick={() => setStatusFilter(flt)}
                    className={`px-3 py-1 bg-white border rounded hover:bg-neutral-100 transition-colors
                      ${statusFilter === flt ? "border-primary-700 text-primary-850 font-extrabold" : "border-neutral-300"}`}
                  >
                    {flt}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-neutral-300 bg-neutral-50/50 text-neutral-500 font-mono uppercase text-[10px] tracking-wider">
                    <th className="p-4">Account ID</th>
                    <th className="p-4">Customer Name</th>
                    <th className="p-4">NID / Reg No</th>
                    <th className="p-4">Entity Type</th>
                    <th className="p-4">KYC Status</th>
                    <th className="p-4">Risk Level</th>
                    <th className="p-4">Assigned RM</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {filtered.map(c => (
                    <tr 
                      key={c.id} 
                      onClick={() => handleSelectCustomer(c)}
                      className="hover:bg-primary-100/30 transition-colors cursor-pointer group"
                    >
                      <td className="p-4 font-mono font-bold text-neutral-800">
                        {c.id}
                      </td>
                      <td className="p-4 font-medium text-neutral-900">
                        <div className="flex items-center gap-3">
                          <img src={c.avatar} alt="avatar" className="w-8 h-8 rounded-full object-cover" />
                          <div>
                            <p className="font-bold text-neutral-800">{c.name}</p>
                            <p className="text-[10px] text-neutral-500">{c.banglaName || "বাংলা নাম অজানা"}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 font-mono text-neutral-600">
                        {c.nidNumber || c.rjscNumber || "—"}
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded bg-neutral-100 text-neutral-700 font-medium">
                          {c.entityType}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase
                          ${c.kycStatus === "Complete" ? "bg-success-100 text-success-700" : ""}
                          ${c.kycStatus === "Pending Review" ? "bg-warning-100 text-warning-700" : ""}
                          ${c.kycStatus === "In Progress" ? "bg-primary-100 text-primary-800" : ""}
                          ${c.kycStatus === "Rejected" ? "bg-danger-100 text-danger-700" : ""}
                          ${c.kycStatus === "Expired" ? "bg-neutral-200 text-neutral-600" : ""}
                        `}>
                          <span className={`w-1.5 h-1.5 rounded-full 
                            ${c.kycStatus === "Complete" ? "bg-success-700" : ""}
                            ${c.kycStatus === "Pending Review" ? "bg-warning-700" : ""}
                            ${c.kycStatus === "In Progress" ? "bg-primary-500" : ""}
                            ${c.kycStatus === "Rejected" ? "bg-danger-700" : ""}
                            ${c.kycStatus === "Expired" ? "bg-neutral-600" : ""}
                          `} />
                          {c.kycStatus}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1.5 font-medium">
                          <span className={`w-2.5 h-2.5 rounded-full
                            ${c.riskRating === "Low" ? "bg-success-650" : ""}
                            ${c.riskRating === "Medium" ? "bg-warning-700" : ""}
                            ${c.riskRating === "High" ? "bg-danger-700 animate-pulse" : ""}
                          `} />
                          <span>{c.riskRating}</span>
                        </div>
                      </td>
                      <td className="p-4 text-neutral-600">
                        {c.assignedRM}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleSelectCustomer(c); }}
                            className="p-1 rounded hover:bg-neutral-200 text-neutral-700"
                            title="View KYC file details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleEditCustomer(c); }}
                            className="p-1 rounded hover:bg-neutral-200 text-neutral-700"
                            title="Edit Customer Dossier"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. CREATE NEW ACCOUNT WIZARD (STEP-BY-STEP SPECIFICATION PAGES 25-27) */}
      {viewMode === "wizard" && (
        <div className="bg-white border border-neutral-300 rounded-xl shadow-md overflow-hidden">
          
          {/* Top Wizard Shell header */}
          <div className="p-4 border-b border-neutral-300 flex items-center justify-between bg-neutral-50">
            <div>
              <p className="text-[10px] font-bold text-neutral-400 font-mono uppercase tracking-wider">KYC-02 PROCESS WIZARD</p>
              <h2 className="text-sm font-bold text-neutral-900">Create Client KYC Profile</h2>
            </div>
            <button 
              onClick={() => setViewMode("list")}
              className="p-1.5 rounded-full hover:bg-neutral-200 text-neutral-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Horizontal Step Indicator bar */}
          <div className="bg-neutral-100/50 p-4 border-b border-neutral-300 flex items-center justify-between text-xs font-semibold px-8 whitespace-nowrap overflow-x-auto gap-4">
            <div className="flex items-center gap-6 w-full max-w-4xl mx-auto">
              {[
                { s: 1, name: "Entity selection" },
                { s: 2, name: "NID checking" },
                { s: 3, name: "Tax & details form" },
                { s: 4, name: "Upload checklist" },
                { s: 5, name: "Risk verification" },
                { s: 6, name: "Verify & submit" }
              ].map(item => (
                <div key={item.s} className="flex items-center gap-2 flex-shrink-0">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2
                    ${wizardStep === item.s 
                      ? "bg-primary-700 border-primary-700 text-white" 
                      : wizardStep > item.s 
                        ? "bg-success-100 border-success-700 text-success-700" 
                        : "border-neutral-300 text-neutral-400 bg-white"
                    }`}>
                    {wizardStep > item.s ? "✓" : item.s}
                  </span>
                  <span className={`${wizardStep === item.s ? "text-primary-850 font-bold" : "text-neutral-500"}`}>
                    {item.name}
                  </span>
                  {item.s < 6 && <span className="text-neutral-300 font-mono">→</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Step Contents */}
          <div className="p-8 max-w-4xl mx-auto min-h-[400px] text-xs">
            
            {/* Step 1: Select Entity Type Grid */}
            {wizardStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-extrabold text-neutral-900">Select entity type</h3>
                  <p className="text-neutral-500 mt-1">Choose the registration category of the client you are onboarding today.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                  {([
                    "Individual",
                    "Sole Proprietorship",
                    "Partnership",
                    "Private Ltd Company",
                    "Public Ltd Company",
                    "NGO/Trust"
                  ] as EntityType[]).map(entityName => (
                    <div 
                      key={entityName}
                      onClick={() => handleEntitySelect(entityName)}
                      className={`p-5 rounded-xl border border-neutral-300 bg-white cursor-pointer transition-all flex flex-col justify-between h-[140px]
                        ${selectedEntity === entityName 
                          ? "border-primary-700 bg-primary-100/30 ring-2 ring-primary-700/20" 
                          : "hover:border-primary-500 hover:shadow-2xs"
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <Building className="w-6 h-6 text-primary-800" />
                        {selectedEntity === entityName && <div className="w-5 h-5 rounded-full bg-primary-700 text-white flex items-center justify-center text-[10px]">✓</div>}
                      </div>
                      <div>
                        <p className="font-bold text-neutral-800 text-sm leading-tight">{entityName}</p>
                        <p className="text-[10px] text-neutral-400 mt-1 leading-relaxed">Click to load checklist schema.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: NID Verification form */}
            {wizardStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-extrabold text-neutral-900">National ID verification</h3>
                  <p className="text-neutral-500 mt-1">Check database matches with the Election Commission.</p>
                </div>

                <div className="max-w-md bg-neutral-50 border border-neutral-200 p-6 rounded-xl space-y-4">
                  <div className="space-y-2">
                    <label className="font-bold text-neutral-700">Enter National NID Number (10 or 17 digits):</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 4820 1923 0192 3"
                      value={nidInput}
                      onChange={(e) => setNidInput(e.target.value)}
                      className="w-full h-10 px-3 bg-white border border-neutral-350 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-700 font-mono text-sm tracking-wide text-neutral-800"
                    />
                  </div>

                  <button
                    disabled={isVerifyingNID}
                    onClick={formatNIDAndVerify}
                    className="w-full h-10 bg-primary-700 hover:bg-primary-500 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    {isVerifyingNID ? "VERIFYING DIRECT WITH ELECTION COMM..." : "CHECK CITIZEN DATABASE Match"}
                  </button>
                </div>

                {nidVerified && (
                  <div className="border border-success-700 bg-success-100/45 p-6 rounded-xl animate-fade-in flex flex-col md:flex-row gap-6 mt-4">
                    <div className="w-32 h-[150px] bg-neutral-300 rounded overflow-hidden flex items-center justify-center p-1 bg-white border">
                      <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120" alt="NID portrait" className="w-full h-full object-cover rounded" />
                    </div>
                    
                    <div className="flex-1 space-y-2.5">
                      <p className="font-bold text-success-800 text-sm flex items-center gap-1">
                        <Check className="w-4 h-4" /> Identity Match Found (99.8% precision)
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="text-neutral-400 font-semibold block uppercase text-[10px]">Name (English)</span>
                          <span className="font-bold text-neutral-800">Tasnim Rahman</span>
                        </div>
                        <div>
                          <span className="text-neutral-400 font-semibold block uppercase text-[10px]">বাংলা নাম</span>
                          <span className="font-bold text-neutral-800">তাসনিম রহমান</span>
                        </div>
                        <div>
                          <span className="text-neutral-400 font-semibold block uppercase text-[10px]">Date of Birth</span>
                          <span className="font-bold text-neutral-800">14 May 1992</span>
                        </div>
                        <div>
                          <span className="text-neutral-400 font-semibold block uppercase text-[10px]">Father's Name</span>
                          <span className="font-bold text-neutral-800">M. A. Rahman</span>
                        </div>
                      </div>
                      
                      <div className="pt-2 border-t border-success-300 flex gap-4">
                        <label className="flex items-center gap-2 font-semibold text-neutral-700 cursor-pointer">
                          <input type="checkbox" defaultChecked className="rounded border-neutral-300 text-success-700 focus:ring-success-500" />
                          <span>Check details match with applicant NID paper?</span>
                        </label>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Tax & Details Form */}
            {wizardStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-extrabold text-neutral-900">Demographic & Corporate Form Details</h3>
                  <p className="text-neutral-500 mt-1">Fill out the mandatory KYC fields. Form fields mapping will highlight attribution in colors.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1 bg-white p-3 rounded-lg border-l-4 border-indigo-700 bg-neutral-50">
                    <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-widest block mb-1">Customer Input</span>
                    <label className="font-bold text-neutral-700">Client Name English *</label>
                    <input type="text" value={newClientName} onChange={(e) => setNewClientName(e.target.value)} className="w-full h-8 px-2 bg-white border border-neutral-300 rounded text-xs" />
                  </div>

                  <div className="space-y-1 bg-white p-3 rounded-lg border-l-4 border-emerald-700 bg-neutral-50">
                    <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest block mb-1">Bank Official input</span>
                    <label className="font-bold text-neutral-700">Mobile Address *</label>
                    <input type="text" value={newClientMobile} onChange={(e) => setNewClientMobile(e.target.value)} className="w-full h-8 px-2 bg-white border border-neutral-300 rounded text-xs" />
                  </div>

                  <div className="space-y-1 bg-white p-3 rounded-lg border-l-4 border-indigo-700 bg-neutral-50">
                    <span className="text-[10px] font-bold text-indigo-700 uppercase tracking-widest block mb-1">Customer Input</span>
                    <label className="font-bold text-neutral-700">Contact Email *</label>
                    <input type="text" value={newClientEmail} onChange={(e) => setNewClientEmail(e.target.value)} className="w-full h-8 px-2 bg-white border border-neutral-300 rounded text-xs" />
                  </div>

                  <div className="space-y-1 bg-white p-3 rounded-lg border-l-4 border-amber-700 bg-neutral-50">
                    <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest block mb-1">AI Extracted from Statement</span>
                    <label className="font-bold text-neutral-700">Business Premises Address *</label>
                    <input type="text" value={newClientAddress} onChange={(e) => setNewClientAddress(e.target.value)} className="w-full h-8 px-2 bg-white border border-neutral-300 rounded text-xs" />
                  </div>
                </div>

                <div className="bg-neutral-100 border p-4 rounded bg-neutral-50 font-mono text-[10px] flex gap-4 text-neutral-500 justify-center">
                  <span>Attribution Color Legend:</span>
                  <span className="flex items-center gap-1 font-bold text-indigo-700">■ Customer Input</span>
                  <span className="flex items-center gap-1 font-bold text-emerald-700">■ Bank RM input</span>
                  <span className="flex items-center gap-1 font-bold text-amber-700">■ AI Extracted</span>
                </div>
              </div>
            )}

            {/* Step 4: Documents upload */}
            {wizardStep === 4 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-extrabold text-neutral-900">Required Document Intake checklist</h3>
                  <p className="text-neutral-500 mt-1">Upload files under 10MB to run active AI-checks check.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Left checklist */}
                  <div className="md:col-span-5 space-y-2 border-r pr-6">
                    <span className="text-[10px] font-mono font-bold uppercase text-neutral-400 block mb-2">Checklist by Entity</span>
                    
                    <div className="p-3 bg-success-100 border border-success-300 text-success-800 rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-success-700 font-bold" />
                        <span className="font-bold">National ID Card</span>
                      </div>
                      <span className="text-[10px] font-semibold bg-success-700 text-white px-1.5 py-0.5 rounded">PASSED</span>
                    </div>

                    <div className={`p-3 rounded-lg flex items-center justify-between border
                      ${uploadedFiles.length > 0 
                        ? "bg-success-100 border-success-300 text-success-800" 
                        : "bg-neutral-50 border-neutral-300 text-neutral-500"}`}>
                      <div className="flex items-center gap-2 font-bold">
                        {uploadedFiles.length > 0 ? <Check className="w-4 h-4 text-success-700" /> : <Clock className="w-4 h-4 text-neutral-400" />}
                        <span>Trade License (mandatory)</span>
                      </div>
                      <span className="text-[10px] font-mono uppercase font-semibold">{uploadedFiles.length > 0 ? "Uploaded" : "Pending"}</span>
                    </div>
                  </div>

                  {/* Right upload area */}
                  <div className="md:col-span-7 flex flex-col justify-center items-center">
                    <div 
                      onClick={() => handleFileUpload("Trade_License_Banani.pdf")}
                      className="w-full h-40 border-2 border-dashed border-neutral-300 rounded-xl hover:border-primary-700 hover:bg-primary-100/10 cursor-pointer flex flex-col items-center justify-center p-6 text-center transition-all"
                    >
                      <FolderPlus className="w-8 h-8 text-neutral-400 group-hover:text-primary-800 mb-2 animate-pulse" />
                      <p className="font-extrabold text-neutral-800 text-xs">Drag and drop business documents here</p>
                      <p className="text-[10px] text-neutral-500 mt-1">Accepted formats: PDF, PNG, JPG (Max 10MB)</p>
                      <p className="text-xs font-bold text-primary-800 underline mt-3.5">Browse localized trade file on disk</p>
                    </div>

                    {isAnalyzingDoc && (
                      <div className="w-full mt-4 p-4 border border-primary-300 bg-primary-100/30 rounded flex items-center gap-3 text-primary-800 font-semibold animate-pulse">
                        <Sparkles className="w-4 h-4 text-primary-700" />
                        <span>AI OCR Engine and Check compliance algorithm analyzing Trade_License_Banani.pdf...</span>
                      </div>
                    )}

                    {uploadedFiles.length > 0 && !isAnalyzingDoc && (
                      <div className="w-full mt-4 p-4 border border-success-300 bg-success-100/40 rounded-lg flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-success-750" />
                          <div>
                            <p className="font-bold text-neutral-800">Trade_License_Banani.pdf (Checked)</p>
                            <p className="text-[10px] text-neutral-500">Auto-matched with Banani premise registration. Authenticity: 100%</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-success-700 bg-white px-2 py-0.5 rounded border border-success-200 uppercase font-mono">Passed</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Risk Verification scorecard */}
            {wizardStep === 5 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-extrabold text-neutral-900">Operational Risk Check Calculator</h3>
                  <p className="text-neutral-500 mt-1">Automated system compliance score based on location, sector, and background checks.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="bg-neutral-50 border p-6 rounded-xl flex flex-col items-center">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase font-mono mb-2">Calculated Risk Index</span>
                    <div className="w-24 h-24 rounded-full border-8 border-success-700 flex items-center justify-center shadow-inner">
                      <span className="text-2xl font-black text-success-800 font-mono">14</span>
                    </div>
                    <span className="text-xs font-bold text-success-700 mt-3">Risk Assessment: LOW RISK</span>
                    <span className="text-[10px] text-neutral-500 text-center max-w-xs mt-1">Recommended CDD: Simplified diligence verification flow acceptable.</span>
                  </div>

                  <div className="space-y-3">
                    <p className="font-bold text-neutral-700 uppercase tracking-wide text-[10px]">Contributing parameters checking score:</p>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center bg-white p-2 rounded border text-xs">
                        <span>Identity verification Match</span>
                        <span className="font-bold text-success-750">0.0 (Green)</span>
                      </div>
                      <div className="flex justify-between items-center bg-white p-2 rounded border text-xs">
                        <span>Geographic Branch Check</span>
                        <span className="font-bold text-success-750">1.2 (Low risk)</span>
                      </div>
                      <div className="flex justify-between items-center bg-white p-2 rounded border text-xs">
                        <span>Business Sector NPL Weight</span>
                        <span className="font-bold text-warning-700">2.5 (Medium risk)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 6: Verify and Submit */}
            {wizardStep === 6 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-extrabold text-neutral-900">Review Application details for submit</h3>
                  <p className="text-neutral-500 mt-1">Check compliance audit list matches below before routing to compliance cue.</p>
                </div>

                <div className="bg-neutral-100 p-6 rounded-xl space-y-4 bg-neutral-50/50">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-neutral-400 font-semibold block uppercase text-[10px]">Client Name</span>
                      <p className="font-bold text-sm text-neutral-800">{newClientName || "Tasnim Rahman"}</p>
                    </div>
                    <div>
                      <span className="text-neutral-400 font-semibold block uppercase text-[10px]">Entity Registration Category</span>
                      <p className="font-bold text-sm text-neutral-800">{selectedEntity || "Sole Proprietorship"}</p>
                    </div>
                  </div>

                  <div className="p-4 border border-success-700 bg-success-100/35 rounded-lg space-y-2 text-success-800">
                    <p className="font-bold flex items-center gap-1"><Check className="w-4 h-4 text-success-700" /> Compliance Checklist validated</p>
                    <p className="text-[10px] text-neutral-600">✓ All fields filled, ✓ NID authenticated, ✓ Risk scorecard low risk verified.</p>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Footer Navigation Buttons */}
          <div className="p-4 border-t border-neutral-300 bg-neutral-50 flex items-center justify-between">
            <button
              disabled={wizardStep === 1}
              onClick={() => setWizardStep(prev => prev - 1)}
              className="px-4 py-2 border rounded hover:bg-neutral-100 text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50 disabled:pointer-events-none"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous step
            </button>

            {wizardStep < 6 ? (
              <button
                disabled={wizardStep === 1 && !selectedEntity}
                onClick={() => setWizardStep(prev => prev + 1)}
                className="px-4 py-2 bg-primary-700 text-white rounded font-bold text-xs flex items-center gap-1.5 hover:bg-primary-500 transition-colors disabled:opacity-50"
              >
                Next step
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmitOnboarding}
                className="px-5 py-2 bg-success-700 hover:bg-success-800 text-white font-extrabold rounded text-xs flex items-center gap-1 transition-colors-all"
              >
                Submit for Approval
              </button>
            )}
          </div>
        </div>
      )}

      {/* 3. DETAILED CORE SPECIFICATIONS FOR INDIVIDUAL KYC LOG DIRECTORY */}
      {viewMode === "detail" && selectedCust && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setViewMode("list")}
              className="px-3 py-1.5 border hover:bg-neutral-100 rounded text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Dossiers list
            </button>
            <span className="text-xs font-bold text-neutral-400 font-mono tracking-widest bg-neutral-150 px-2 py-0.5 rounded">CUSTOMER dossier {selectedCust.id}</span>
          </div>

          <div className="bg-white border border-neutral-300 rounded-xl p-6 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={selectedCust.avatar} alt="logo" className="w-14 h-14 rounded-full border border-primary-500 object-cover" />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg md:text-xl font-black text-neutral-900 font-sans tracking-tight">{selectedCust.name}</h2>
                  <span className="bg-neutral-100 font-bold px-1.5 py-0.5 rounded text-[10px] text-neutral-600">{selectedCust.entityType}</span>
                </div>
                <p className="text-xs text-neutral-500 mt-1">Assigned RM: {selectedCust.assignedRM} • Mobile: {selectedCust.mobile} • Created: {selectedCust.createdDate}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className={`px-2.5 py-1 rounded inline-flex items-center gap-1 text-xs font-bold uppercase
                ${selectedCust.kycStatus === "Complete" ? "bg-success-100 text-success-700" : "bg-warning-100 text-warning-700"}`}
              >
                <Check className="w-4 h-4" /> KYC {selectedCust.kycStatus}
              </span>
              <button 
                onClick={() => {
                  setSelectedCustomerId(selectedCust.id);
                  setActiveRoute("/customers");
                }}
                className="px-3 py-2 bg-primary-750 hover:bg-primary-500 text-white rounded text-xs font-semibold transition"
              >
                View 360 profile
              </button>
            </div>
          </div>

          {/* Dossier info breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left box details */}
            <div className="lg:col-span-7 bg-white border border-neutral-300 rounded-xl p-6 space-y-4 text-xs">
              <h3 className="font-bold text-neutral-900 border-b pb-2">National ID Demographic Data</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-neutral-400 font-semibold block uppercase text-[9px]">English Name</span>
                  <span className="font-bold text-neutral-800">{selectedCust.name}</span>
                </div>
                <div>
                  <span className="text-neutral-400 font-semibold block uppercase text-[9px]">বাংলা নাম</span>
                  <span className="font-bold text-neutral-800">{selectedCust.banglaName || "তাসনিম রহমান"}</span>
                </div>
                <div>
                  <span className="text-neutral-400 font-semibold block uppercase text-[9px]">NID / Passport Registration</span>
                  <span className="font-bold text-neutral-800 font-mono">{selectedCust.nidNumber || selectedCust.rjscNumber || "—"}</span>
                </div>
                <div>
                  <span className="text-neutral-400 font-semibold block uppercase text-[9px]">Date of Birth</span>
                  <span className="font-bold text-neutral-800">{selectedCust.dob || "—"}</span>
                </div>
                <div>
                  <span className="text-neutral-400 font-semibold block uppercase text-[9px]">Father's Name</span>
                  <span className="font-bold text-neutral-800">{selectedCust.fatherName || "—"}</span>
                </div>
                <div>
                  <span className="text-neutral-400 font-semibold block uppercase text-[9px]">Mother's Name</span>
                  <span className="font-bold text-neutral-800">{selectedCust.motherName || "—"}</span>
                </div>
              </div>

              <div>
                <span className="text-neutral-400 font-semibold block uppercase text-[9px] mb-0.5">Permanent Address</span>
                <span className="font-bold text-neutral-800">{selectedCust.address || "Block B, Gulshan-2, Dhaka 1212"}</span>
              </div>
            </div>

            {/* Right details box: Documents checklist inside customer detail */}
            <div className="lg:col-span-5 bg-white border border-neutral-300 rounded-xl p-6 space-y-4">
              <h3 className="font-bold text-neutral-900 border-b pb-2 text-xs">Verified Documents on File</h3>
              
              <div className="space-y-2.5 text-xs font-semibold text-neutral-700">
                {documents.filter(d => d.linkedEntityId === selectedCust.id).map(doc => (
                  <div key={doc.id} className="p-3 bg-neutral-50 hover:bg-neutral-100 border rounded flex items-center justify-between">
                    <div>
                      <p className="font-bold text-neutral-800">{doc.name}</p>
                      <p className="text-[10px] text-neutral-500">{doc.type} • Uploaded {doc.uploadDate}</p>
                    </div>
                    <span 
                      onClick={() => {
                        setSelectedDocId(doc.id);
                        setViewMode("review");
                      }}
                      className="px-2 py-1 bg-white hover:bg-primary-100 border text-[10px] text-primary-850 rounded uppercase font-bold cursor-pointer"
                    >
                      AI Review Workspace
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 4. AI DOCUMENT SPLIT-SCREEN REVIEW PANEL (KYC-04 SPECIFICATIONS PAGE 30-31) */}
      {viewMode === "review" && (
        <div className="bg-white border rounded-xl overflow-hidden shadow-2xl flex flex-col lg:flex-row h-[750px]">
          
          {/* Split 1: Left Document Viewer (60%) */}
          <div className="lg:w-3/5 bg-neutral-900 text-white flex flex-col justify-between p-4 h-1/2 lg:h-full relative select-none">
            
            {/* Viewer toolbar top */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="bg-primary-700 px-2 py-0.5 rounded text-[9px] font-mono tracking-wider font-extrabold uppercase">Rivex Legal Viewer</span>
                <span className="text-xs text-white-70 truncate font-mono">Trade_License_ CEPZ_BD.pcf</span>
              </div>
              <div className="flex gap-2 text-xs font-semibold text-white/80">
                <button className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded">Zoom -</button>
                <span className="self-center">100%</span>
                <button className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded">Zoom +</button>
                <button className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded">Rotate</button>
              </div>
            </div>

            {/* Document display visual */}
            <div className="flex-1 flex items-center justify-center p-6 relative overflow-hidden bg-neutral-950/80">
              
              {/* Simulated legal paper */}
              <div className="w-full max-w-sm aspect-[4/5] bg-cream text-neutral-900 p-8 shadow-2xl rounded relative font-sans text-[10px] border-l-8 border-primary-500">
                
                {/* Government crest */}
                <div className="text-center space-y-1 mb-6 border-b pb-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-700 border-2 mx-auto" />
                  <p className="font-extrabold uppercase leading-none text-xs text-emerald-800">CHATTOGRAM CITY CORPORATION</p>
                  <p className="text-[8px] uppercase font-bold text-neutral-500">TRADE LICENSE REGISTER OFFICE</p>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    {/* Hover check triggers */}
                    <div className="absolute -left-2 -top-1.5 px-1 bg-success-700 text-white text-[7px] font-bold rounded">AI MATCHED (PREMISE)</div>
                    <div className="p-1 border border-success-700 bg-success-100 rounded">
                      <p className="text-neutral-450 leading-none">Register Address Premises:</p>
                      <p className="font-extrabold text-neutral-850 text-[11px] leading-tight">Plot 22, CEPZ, Chattogram</p>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-2 -top-1.5 px-1 bg-danger-700 text-white text-[7px] font-bold rounded animate-pulse">AI DISCREPANCY</div>
                    <div className="p-1 border border-danger-700 bg-danger-100 rounded">
                      <p className="text-neutral-450 leading-none">License Register Number ID:</p>
                      <p className="font-extrabold text-danger-900 text-[11px] leading-tight">TR-2026-9011B</p>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-8 right-8 text-right text-[8px] font-bold text-neutral-400">
                  <p>DEPUTY COMMISSIONER OFFICE</p>
                  <p className="text-[7px]">CHATTOGRAM DIVISION, BANGLADESH</p>
                </div>
              </div>
            </div>

            {/* Annotation status strip */}
            <div className="p-2.5 bg-neutral-950 border-t border-white/10 flex justify-between text-[11px] text-white/50">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-success-700" /> Green overlays = Exact Matches</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-danger-700" /> Red overlays = OCR Discrepancies</span>
            </div>
          </div>

          {/* Split 2: Right Review Controls panel (40%) */}
          <div className="lg:w-2/5 p-6 space-y-6 overflow-y-auto h-1/2 lg:h-full flex flex-col justify-between">
            
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <p className="text-[10px] font-mono font-bold text-neutral-400 uppercase">AI AUDITS ANALYSIS CONTROL PANEL</p>
                  <h3 className="text-sm font-extrabold text-neutral-900">Trade License OCR Match</h3>
                </div>
                <button 
                  onClick={() => setViewMode("detail")}
                  className="p-1 rounded-full hover:bg-neutral-100 text-neutral-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Checklist */}
              <div className="space-y-2.5 text-xs font-semibold text-neutral-700">
                <p className="text-[10px] font-mono uppercase text-neutral-400">OCR validations check:</p>
                
                <div className="p-3 bg-success-100 border border-success-300 text-success-800 rounded-lg flex items-center justify-between">
                  <span>Format Check (Readability)</span>
                  <span className="font-bold font-mono">Passed (High density)</span>
                </div>

                <div className="p-3 bg-danger-100 border border-danger-300 text-danger-700 rounded-lg flex items-center justify-between animate-pulse">
                  <span>Cross-Document Suffix Check</span>
                  <span className="font-bold font-mono">Failed (Suffix B mismatch vs X)</span>
                </div>
              </div>

              {/* Action Decision box */}
              <div className="p-4 bg-neutral-50 rounded-xl space-y-3.5 border text-xs">
                <p className="font-bold text-neutral-800 uppercase tracking-wide text-[10px]">CRM Agent Override Decision:</p>
                
                <div className="space-y-2 text-neutral-700">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="decision" defaultChecked className="text-primary-700" />
                    <span>Approve manually (force match with justification)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="decision" className="text-primary-700" />
                    <span>Reject & demand customer re-upload</span>
                  </label>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-neutral-600 block">Supervisor Justification comment:</label>
                  <textarea 
                    placeholder="Provide explanatory remarks for supervisor approval override ledger..."
                    className="w-full h-16 p-2 bg-white border border-neutral-305 rounded"
                  />
                </div>
              </div>

            </div>

            {/* Back triggers bottom */}
            <div className="flex gap-2 pt-4 border-t border-neutral-300">
              <button 
                onClick={() => {
                  showToast("Dossier Saved", "CRM manual override saved. Discrepancy tagged as resolved description.", "success");
                  setViewMode("detail");
                }}
                className="flex-1 h-10 bg-success-700 hover:bg-success-800 text-white font-bold rounded text-xs transition"
              >
                APPLY DECISION
              </button>
              <button 
                onClick={() => setViewMode("detail")}
                className="px-4 h-10 border rounded hover:bg-neutral-100 text-xs font-semibold text-neutral-600 transition"
              >
                CANCEL
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
