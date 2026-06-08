import React, { useState } from "react";
import { useApp } from "../store";
import { 
  Check, 
  Eye, 
  Hand,
  Clock, 
  ArrowRight, 
  PieChart, 
  Activity, 
  TrendingUp, 
  AlertTriangle, 
  UserSquare2, 
  DollarSign, 
  FileCheck,
  CheckCircle,
  TrendingDown,
  Sparkles,
  RefreshCw,
  FolderOpen,
  Users,
  Banknote
} from "lucide-react";

export const DashboardView: React.FC = () => {
  const { 
    currentUser, 
    customers, 
    loans, 
    statements, 
    reports, 
    setActiveRoute, 
    setSelectedCustomerId, 
    setSelectedLoanId,
    showToast 
  } = useApp();

  const [moduleFilter, setModuleFilter] = useState<"All" | "eKYC" | "eLoan" | "eFinancials">("All");

  // Summary counts
  const totalAccounts = customers.length + 242; // Fulfill: complete 245 + progress 38 + pending 12 + rejected 3 = 298
  const pendingReviews = loans.filter(l => l.status !== "Disbursed" && l.status !== "Declined").length + 6;
  const activeLoansCount = loans.filter(l => l.status === "Disbursed").length + 319; // Matches Disbursed 320
  const alertsToday = 3;

  const handleActionRequiredClick = (item: any) => {
    if (item.type === "KYC Review") {
      const customer = customers.find(c => c.name === item.customerName);
      if (customer) {
        setSelectedCustomerId(customer.id);
        setActiveRoute("/customers");
      } else {
        setActiveRoute("/customers");
      }
    } else {
      setSelectedLoanId(item.applicationId);
      setActiveRoute("/eloan");
    }
  };

  // Action required items list (Row 2 page 20)
  const actionRequiredItems = [
    {
      id: "ACT-001",
      priority: "red", // red/amber/blue
      type: "KYC Review",
      customerName: "Desh Garments & Textiles",
      applicationId: "AC-2026-0145",
      timePending: "2 hours",
      statusText: "Verify Trade License Address Mismatch"
    },
    {
      id: "ACT-002",
      priority: "amber",
      type: "Loan Approval",
      customerName: "Baraka Rice Mill & Silo",
      applicationId: "LN-2026-8802",
      timePending: "8 days",
      statusText: "CRG Grade SM - Supervisor Override Needed"
    },
    {
      id: "ACT-003",
      priority: "blue",
      type: "Document Reupload",
      customerName: "Sultana Agro Traders",
      applicationId: "LN-2026-3042",
      timePending: "1 day",
      statusText: "Validate Solar Irriga Refinance Scheme"
    }
  ];

  // Activities logs (Row 5 timeline)
  const timelineActivities = [
    { time: "10:32 AM", text: "Rafiq Ahmed approved loan #LN-2026-0145 for BDT 2.5 Crore" },
    { time: "09:15 AM", text: "Ziaur Rahman validated eKYC dossier for Apex Footwear Ltd" },
    { time: "Yesterday", text: "Farhana Chowdhury updated Bangladesh Bank Interest Rate Caps" },
    { time: "30 May", text: "Rafiq Ahmed initiated new Loan Application #LN-2026-3042" }
  ];

  return (
    <div id="dashboard-view-container" className="p-6 space-y-6 max-w-[1600px] mx-auto animate-fade-in">
      
      {/* Header action bar row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900 font-sans">
            Home Dashboard
          </h1>
          <p className="text-xs md:text-sm text-neutral-500 mt-1">
            Welcome to Rivex. Here is the operational state of your branch and client risk portfolios.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => {
              showToast("Forcing Sync", "Re-fetched latest risk indicators and BB policy rules successfully.", "success");
            }}
            className="flex items-center gap-1.5 h-10 px-3 bg-white border border-neutral-300 hover:bg-neutral-50 rounded-lg text-xs font-semibold text-primary-800 tracking-wider shadow-xs transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            SYNC REFRESH
          </button>
        </div>
      </div>

      {/* Row 1 — Welcome + Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Welcome Card (cols 1-6) */}
        <div 
          id="dashboard-welcome-card"
          className="lg:col-span-6 rounded-xl border border-primary-300 bg-gradient-to-br from-primary-100 to-white p-6 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-primary-900 bg-primary-300/40 px-2 py-0.5 rounded uppercase tracking-wider font-mono">
                {currentUser.role} Account Workspace
              </span>
              <span className="text-[11px] text-neutral-500 font-mono">
                Last login: 2 hours ago
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-primary-900 mt-4">
              Good morning, {currentUser.name}!
            </h2>
            <p className="text-xs md:text-sm text-neutral-700 mt-2 leading-relaxed max-w-md">
              You are assigned to the <span className="font-semibold text-primary-900">{currentUser.branch || "Dhaka Head Office"}</span>. You have <span className="font-extrabold text-primary-900 underline underline-offset-2">{actionRequiredItems.length} critical actions</span> needing review today.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-primary-300/50 flex items-center gap-3">
            <span className="text-xs text-neutral-500">Fast Navigation:</span>
            <div className="flex gap-2 text-xs font-semibold">
              <button onClick={() => setActiveRoute("/ekyc")} className="text-primary-800 hover:text-primary-500 underline">eKYC Panel</button>
              <span className="text-neutral-300">•</span>
              <button onClick={() => setActiveRoute("/eloan")} className="text-primary-800 hover:text-primary-500 underline">eLoan Pipeline</button>
              <span className="text-neutral-300">•</span>
              <button onClick={() => setActiveRoute("/admin")} className="text-primary-800 hover:text-primary-500 underline">Policies Editor</button>
            </div>
          </div>
        </div>

        {/* Quick Stats Strip (cols 7-12) */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          
          {/* Stat Item 1 */}
          <div 
            onClick={() => setActiveRoute("/customers")}
            className="bg-white border border-neutral-300 p-4 rounded-xl cursor-pointer hover:border-primary-500 hover:shadow-xs transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-neutral-500">
              <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Total Directory</span>
              <div className="p-1 rounded bg-primary-100 text-primary-800"><Users className="w-4 h-4" /></div>
            </div>
            <div className="mt-3">
              <span className="text-2xl md:text-3xl font-bold text-neutral-900 font-mono tracking-tight">{totalAccounts}</span>
              <span className="text-[10px] text-success-700 font-semibold block mt-1">↑ +14% month-over-month</span>
            </div>
          </div>

          {/* Stat Item 2 */}
          <div 
            onClick={() => setActiveRoute("/eloan")}
            className="bg-white border border-neutral-300 p-4 rounded-xl cursor-pointer hover:border-primary-500 hover:shadow-xs transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-neutral-500">
              <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Active Advanc. (BDT)</span>
              <div className="p-1 rounded bg-indigo-100 text-indigo-700"><Banknote className="w-4 h-4" /></div>
            </div>
            <div className="mt-3">
              {/* Conver to Crore formatting */}
              <span className="text-2xl md:text-3xl font-bold text-neutral-900 font-mono tracking-tight">12.35 Cr</span>
              <span className="text-[10px] text-neutral-500 block mt-1">Sustained over 320 clients</span>
            </div>
          </div>

          {/* Stat Item 3 */}
          <div 
            onClick={() => setActiveRoute("/approvals")}
            className="bg-white border border-neutral-300 p-4 rounded-xl cursor-pointer hover:border-primary-500 hover:shadow-xs transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-neutral-500">
              <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Uncompleted Tasks</span>
              <div className="p-1 rounded bg-amber-100 text-amber-700"><Clock className="w-4 h-4" /></div>
            </div>
            <div className="mt-3">
              <span className="text-2xl md:text-3xl font-bold text-neutral-900 font-mono tracking-tight">{pendingReviews}</span>
              <span className="text-[10px] text-warning-700 font-semibold block mt-1">Requires authority seal</span>
            </div>
          </div>

          {/* Stat Item 4 */}
          <div 
            onClick={() => setActiveRoute("/efinancials")}
            className="bg-white border border-neutral-300 p-4 rounded-xl cursor-pointer hover:border-primary-500 hover:shadow-xs transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-neutral-500">
              <span className="text-[10px] font-bold uppercase tracking-wider font-mono">Flagged Anomalies</span>
              <div className="p-1 rounded bg-danger-100 text-danger-700"><AlertTriangle className="w-4 h-4" /></div>
            </div>
            <div className="mt-3">
              <span className="text-2xl md:text-3xl font-bold text-danger-700 font-mono tracking-tight">{alertsToday}</span>
              <span className="text-[10px] text-danger-700 font-semibold block mt-1">Ratio breaches monitored</span>
            </div>
          </div>

        </div>
      </div>

      {/* Row 2 — Action Required Panel (Full Width) */}
      <div className="bg-white border border-neutral-300 rounded-xl shadow-xs overflow-hidden">
        <div className="p-4 md:p-6 border-b border-neutral-300 bg-neutral-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">
              CRITICAL PROCESSES NEEDING APPROVAL
            </h3>
            <span className="bg-danger-700 text-white font-bold text-[10px] px-1.5 py-0.5 rounded-full">
              {actionRequiredItems.length}
            </span>
          </div>
          
          {/* Table local module filters */}
          <div className="flex items-center bg-white border border-neutral-300 rounded-lg p-1 text-xs font-semibold text-neutral-700 shadow-3xs">
            {(["All", "eKYC", "eLoan", "eFinancials"] as const).map(mod => (
              <button
                key={mod}
                onClick={() => setModuleFilter(mod)}
                className={`px-3 py-1.5 rounded-md transition-colors 
                  ${moduleFilter === mod 
                    ? "bg-primary-700 text-white shadow-3xs" 
                    : "hover:bg-neutral-100"
                  }`}
              >
                {mod}
              </button>
            ))}
          </div>
        </div>

        {/* Action Table */}
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-300 bg-neutral-50/40 text-neutral-500 uppercase tracking-wider font-mono text-[10px]">
                <th className="p-4 w-[80px]">Priority</th>
                <th className="p-4">Process Type</th>
                <th className="p-4">Customer Account</th>
                <th className="p-4">Reference Key</th>
                <th className="p-4">Pending SLA</th>
                <th className="p-4">Target Issue</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {actionRequiredItems
                .filter(item => {
                  if (moduleFilter === "All") return true;
                  if (moduleFilter === "eKYC") return item.type === "KYC Review";
                  if (moduleFilter === "eLoan") return item.type === "Loan Approval" || item.type === "Document Reupload";
                  return false;
                })
                .map(item => (
                  <tr 
                    key={item.id}
                    className="hover:bg-primary-100/30 transition-colors group cursor-pointer"
                    onClick={() => handleActionRequiredClick(item)}
                  >
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 font-bold uppercase text-[9px] px-2 py-0.5 rounded-full
                        ${item.priority === "red" ? "bg-danger-100 text-danger-700" : ""}
                        ${item.priority === "amber" ? "bg-warning-100 text-warning-700" : ""}
                        ${item.priority === "blue" ? "bg-info-100 text-info-700" : ""}
                      `}>
                        <span className={`w-1.5 h-1.5 rounded-full 
                          ${item.priority === "red" ? "bg-danger-700 animate-pulse" : ""}
                          ${item.priority === "amber" ? "bg-warning-700" : ""}
                          ${item.priority === "blue" ? "bg-info-700" : ""}
                        `} />
                        {item.priority}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-neutral-800">
                      {item.type}
                    </td>
                    <td className="p-4 font-medium text-neutral-800">
                      {item.customerName}
                    </td>
                    <td className="p-4 font-mono text-neutral-600">
                      {item.applicationId}
                    </td>
                    <td className="p-4 font-semibold text-neutral-700">
                      {item.timePending}
                    </td>
                    <td className="p-4 text-neutral-500 italic max-w-sm truncate">
                      {item.statusText}
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleActionRequiredClick(item);
                        }}
                        className="inline-flex items-center gap-1 bg-white border border-neutral-300 hover:border-primary-500 rounded px-2.5 py-1 text-primary-800 font-bold transition-all hover:shadow-2xs"
                      >
                        Review
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row 3 — MODULE WIDGETS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Widget: eKYC Status Donut (cols 1-6) */}
        <div className="lg:col-span-6 bg-white border border-neutral-300 rounded-xl p-6 shadow-xs relative">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5 font-mono">eKYC STATUS PROFILE</p>
          <h3 className="text-sm font-bold text-neutral-900 mb-6">Dossiers Verification Ratios</h3>

          <div className="flex flex-col sm:flex-row items-center justify-around gap-6">
            {/* Custom SVG Donut */}
            <div className="relative w-44 h-44 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background base */}
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#FAFCF8" strokeWidth="8" />
                {/* Complete = 245/298 = 82% */}
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#5A8050" strokeWidth="10" strokeDasharray="251" strokeDashoffset="45" />
                {/* Progress = 38/298 = 13% */}
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#7FB069" strokeWidth="10" strokeDasharray="251" strokeDashoffset="210" />
                {/* Pending Review = 12/298 = 4% */}
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#D97706" strokeWidth="10" strokeDasharray="251" strokeDashoffset="242" />
                {/* Rejected = 3/298 = 1% */}
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#B91C1C" strokeWidth="10" strokeDasharray="251" strokeDashoffset="249" />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-bold tracking-tight text-neutral-900 font-mono">298</span>
                <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest leading-none mt-1">Accounts</span>
              </div>
            </div>

            {/* Legends */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary-700" />
                <span className="font-semibold text-neutral-800">Complete:</span>
                <span className="font-mono text-neutral-500">245 (82%)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary-500" />
                <span className="font-semibold text-neutral-800">In Progress:</span>
                <span className="font-mono text-neutral-500">38 (13%)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-warning-700" />
                <span className="font-semibold text-neutral-800">Pending Review:</span>
                <span className="font-mono text-neutral-500">12 (4%)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-danger-700" />
                <span className="font-semibold text-neutral-800">Rejected:</span>
                <span className="font-mono text-neutral-500">3 (1%)</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-200 flex justify-between items-center">
            <span className="text-[10px] text-neutral-500">NID automated verification accuracy at 98.4%</span>
            <button 
              onClick={() => setActiveRoute("/ekyc")}
              className="text-primary-800 font-bold hover:underline text-xs flex items-center gap-1.5"
            >
              Verify dossiers
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Widget: eLoan Pipeline Funnel Bar (cols 7-12) */}
        <div className="lg:col-span-6 bg-white border border-neutral-300 rounded-xl p-6 shadow-xs relative">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5 font-mono">eLOAN PRODUCT PIPELINE</p>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-neutral-900">Stage Volumes Breakdown</h3>
            <span className="text-xs font-mono font-bold text-primary-850">Total: 426 Active Apps</span>
          </div>

          {/* Funnel Layout */}
          <div className="space-y-3 mt-4 text-xs font-medium">
            <div>
              <div className="flex justify-between text-[10px] text-neutral-600 mb-1">
                <span>Submitted</span>
                <span className="font-mono font-bold">24 files • BDT 4.2 Cr</span>
              </div>
              <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary-300 rounded-full" style={{ width: "35%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-neutral-600 mb-1">
                <span>Document Review</span>
                <span className="font-mono font-bold">18 files • BDT 3.1 Cr</span>
              </div>
              <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary-500 rounded-full" style={{ width: "45%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-neutral-600 mb-1">
                <span>Credit Analysis</span>
                <span className="font-mono font-bold">12 files • BDT 2.1 Cr</span>
              </div>
              <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary-700 rounded-full" style={{ width: "55%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-neutral-600 mb-1">
                <span>Pending Approval</span>
                <span className="font-mono font-bold">8 files • BDT 1.2 Cr</span>
              </div>
              <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                <div className="h-full bg-olive-700 rounded-full" style={{ width: "25%" }} />
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-neutral-200 flex justify-between items-center">
            <span className="text-[10px] text-neutral-500">Average process duration 4.2 days</span>
            <button 
              onClick={() => setActiveRoute("/eloan")}
              className="text-primary-800 font-bold hover:underline text-xs flex items-center gap-1.5"
            >
              Analyze credits
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* Row 4 — FINANCIALS & AI ALERTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Widget: Financials Health Average CRG score (cols 1-6) */}
        <div className="lg:col-span-6 bg-white border border-neutral-300 rounded-xl p-6 shadow-xs relative">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5 font-mono">FINANCIAL RATIOS HEALTH</p>
          <h3 className="text-sm font-bold text-neutral-900 mb-4">CRG Scoring Weights & Portfolio NPA</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
            {/* Visual Gauge */}
            <div className="flex flex-col items-center justify-center p-4 bg-neutral-50 border border-neutral-200 rounded-xl">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">AGGREGATE CRG</span>
              <div className="relative w-28 h-14 overflow-hidden flex items-end justify-center mb-1">
                {/* Arc gauge bar representation */}
                <div className="absolute top-0 left-0 w-28 h-28 rounded-full border-8 border-neutral-200" />
                <div className="absolute top-0 left-0 w-28 h-28 rounded-full border-8 border-primary-700 border-b-transparent border-r-transparent transform rotate-45" />
                <span className="text-2xl font-black text-neutral-900 relative z-10 leading-none">GD</span>
              </div>
              <span className="text-xs font-bold text-primary-800 mt-1">Average Grade (Good)</span>
              <span className="text-[10px] text-neutral-400 mt-0.5">Calculated over corporate list</span>
            </div>

            {/* Sparkline & metrics lists */}
            <div className="flex flex-col justify-between py-2 text-xs">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span>Current Portfolio NPA</span>
                    <span className="text-danger-750">2.1%</span>
                  </div>
                  {/* Custom Sparkline wrapper */}
                  <div className="h-6 w-full flex items-end gap-1 px-1">
                    {[12, 10, 14, 15, 13, 9, 8, 7, 10, 11, 8, 6].map((h, i) => (
                      <div key={i} className="flex-1 bg-danger-700 hover:bg-danger-900 rounded-xs transition-all" style={{ height: `${h * 1.5}px` }} title={`NPA Ratio: ${(h/4).toFixed(1)}%`} />
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-semibold">
                    <span>CMSME Lending Ratio</span>
                    <span className="text-primary-800 font-mono font-bold">24.5%</span>
                  </div>
                  <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden mt-1.5">
                    <div className="h-full bg-primary-700 rounded-full" style={{ width: "90%" }} title="BB mandatory 27% target" />
                  </div>
                  <span className="text-[9px] text-neutral-500 mt-1 block">90% of Bangladesh Bank mandatory 27% target met</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-200 flex justify-between items-center">
            <span className="text-[10px] text-neutral-500">Asset-Liability ledger reviewed on 31 May</span>
            <button 
              onClick={() => setActiveRoute("/efinancials")}
              className="text-primary-800 font-bold hover:underline text-xs flex items-center gap-1.5"
            >
              Ratios summary
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Widget: AI ALERTS (cols 7-12) */}
        <div className="lg:col-span-6 bg-white border border-neutral-300 rounded-xl p-6 shadow-xs relative">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5 font-mono">INTELLIGENT INSIGHTS</p>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-primary-500" />
              Latest AI Alerts
            </h3>
            <span className="text-[10px] font-bold text-primary-900 bg-primary-100 px-2 py-0.5 rounded font-mono">SLA & Credit Guard</span>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-2 text-xs">
              <AlertTriangle className="w-4 h-4 text-warning-700 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-neutral-800">Trade License Expiration Alert</p>
                <p className="text-[10px] text-neutral-500">ABC Ltd: Trade license expires in 45 days. Form checklist flagged for update.</p>
                <button onClick={() => { setSelectedCustomerId("AC-2026-0145"); setActiveRoute("/customers"); }} className="text-primary-800 font-bold hover:underline font-mono text-[9px] mt-1 block">INVESTIGATE APPLICANT →</button>
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs">
              <AlertTriangle className="w-4 h-4 text-danger-700 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-neutral-800">Sector NPL Breaching Warning</p>
                <p className="text-[10px] text-neutral-500">Textile sector NPL is trending up globally. CMSME scoring parameters updated.</p>
                <button onClick={() => setActiveRoute("/efinancials")} className="text-primary-800 font-bold hover:underline font-mono text-[9px] mt-1 block">MANAGE RATIO STANDARDS →</button>
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs">
              <Activity className="w-4 h-4 text-info-700 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-neutral-800">Application Breaches SLA Threshold</p>
                <p className="text-[10px] text-neutral-500">5 credit files exceed the 7-day SLA. Escalation rules scheduled.</p>
                <button onClick={() => setActiveRoute("/approvals")} className="text-primary-800 font-bold hover:underline font-mono text-[9px] mt-1 block">PROCESS QUEUE NOW →</button>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Row 5 — ACTIVITY TIMELINE (FULL WIDTH) */}
      <div className="bg-white border border-neutral-300 rounded-xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 font-mono">AUDITED LOG TIMELINE</p>
          <h3 className="text-sm font-bold text-neutral-900">Recent Branch Activity</h3>
        </div>

        <div className="relative border-l border-neutral-300 pl-6 space-y-6">
          {timelineActivities.map((act, i) => (
            <div key={i} className="relative text-xs">
              {/* Dot marker */}
              <div className="absolute -left-[30px] top-1 w-3.5 h-3.5 rounded-full bg-primary-700 border-2 border-white shadow-sm flex items-center justify-center p-0.5">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-[10px] font-bold text-neutral-400 font-mono uppercase mr-4 inline-block w-20">{act.time}</span>
              <span className="font-medium text-neutral-800">{act.text}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-neutral-200 text-center">
          <button 
            onClick={() => setActiveRoute("/audit")}
            className="text-xs text-primary-700 font-bold hover:underline flex items-center gap-1.5 mx-auto"
          >
            Open secure immutable audit log trail
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
};
