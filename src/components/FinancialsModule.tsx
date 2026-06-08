import React, { useState } from "react";
import { useApp } from "../store";
import { FinancialStatement, CMSMECluster } from "../types";
import { 
  Building, 
  ArrowLeft, 
  Check, 
  X, 
  AlertTriangle, 
  Sparkles, 
  Sliders, 
  HelpCircle,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  ShieldCheck,
  Zap,
  BarChart4,
  FileCheck,
  Lock
} from "lucide-react";

export const FinancialsModule: React.FC = () => {
  const { 
    statements, 
    setStatements, 
    currentUser, 
    addAudit, 
    showToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState<"lobby" | "credit" | "warning" | "portfolio">("lobby");
  const [selectedStatement, setSelectedStatement] = useState<FinancialStatement | null>(statements[0]);
  
  // Collapse state for financials left panel
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);

  // Recalculates ratios in state dynamically when numbers are customized by Bank RM
  const handleFinancialFieldChange = (section: "balanceSheet" | "incomeStatement", field: string, value: number) => {
    if (!selectedStatement) return;

    setStatements(prev => prev.map(s => {
      if (s.id === selectedStatement.id) {
        const updated = { ...s };
        if (section === "balanceSheet") {
          updated.balanceSheet = { ...updated.balanceSheet, [field]: value };
        } else {
          updated.incomeStatement = { ...updated.incomeStatement, [field]: value };
        }
        
        // Re-run matching credit equations
        // Current Assets = cash + receivables + inventory. liabilities = shortTermLiabilities
        const currentAssets = updated.balanceSheet.cash + updated.balanceSheet.accountsReceivable + updated.balanceSheet.inventory;
        const shortLiab = updated.balanceSheet.shortTermLiabilities || 1;
        updated.ratios.currentRatio = parseFloat((currentAssets / shortLiab).toFixed(2));
        
        // D/E = (shortTerm + longTerm) / equity
        const totalLiab = updated.balanceSheet.shortTermLiabilities + updated.balanceSheet.longTermLiabilities;
        const equity = updated.balanceSheet.equity || 1;
        updated.ratios.debtToEquity = parseFloat((totalLiab / equity).toFixed(2));

        // Update score and grade
        if (updated.ratios.currentRatio > 1.5 && updated.ratios.debtToEquity < 1.5) {
          updated.crgScore = 82;
          updated.crgGrade = "SUP";
        } else if (updated.ratios.debtToEquity > 2.5) {
          updated.crgScore = 48;
          updated.crgGrade = "SM";
        } else {
          updated.crgScore = 71;
          updated.crgGrade = "GD";
        }

        // Live update active selection
        setSelectedStatement(updated);
        return updated;
      }
      return s;
    }));
  };

  // Interactive Stress Tester
  const [stressScenario, setStressScenario] = useState("Interest Rate Shock");
  const [npaIncreaseRate, setNpaIncreaseRate] = useState(1.4); // Local state for simulated outputs

  const handleScenarioChange = (scen: string) => {
    setStressScenario(scen);
    if (scen === "Interest Rate Shock") setNpaIncreaseRate(1.4);
    else if (scen === "Revenue Decline") setNpaIncreaseRate(2.8);
    else if (scen === "Sector Shock") setNpaIncreaseRate(3.1);
    else setNpaIncreaseRate(0.8);
  };

  return (
    <div className="p-6 max-w-[1600px] mx-auto animate-fade-in space-y-6 text-xs">
      
      {/* Top Main module Navigation tab bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900 font-sans">
            eFinancials Hub
          </h1>
          <p className="text-neutral-500 mt-1">
            Audited financial ratios verification worksheet, automatic CRG calculators, and stress scenario calculators.
          </p>
        </div>

        <div className="flex bg-neutral-200 p-1 rounded-lg text-neutral-700 font-bold self-start md:self-auto shadow-3xs">
          {(["lobby", "credit", "warning", "portfolio"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded transition-all uppercase tracking-wider text-[10px]
                ${activeTab === tab 
                  ? "bg-primary-900 text-white shadow-3xs font-extrabold" 
                  : "hover:text-neutral-800"
                }`}
            >
              {tab === "lobby" ? "Statements Lobby" : tab === "credit" ? "3-Panel Worksheet" : tab === "warning" ? "Early warnings" : "Portfolio Analytics"}
            </button>
          ))}
        </div>
      </div>

      {/* TABS CONTAINER 1: STATEMENTS LIST LOBBY */}
      {activeTab === "lobby" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-white border rounded-xl p-4 shadow-3xs">
              <span className="text-[9px] font-bold text-neutral-400 font-mono tracking-wider block mb-1">TOTAL STATEMENTS</span>
              <span className="text-2xl font-black text-neutral-900 font-mono">148</span>
              <span className="text-[10px] text-neutral-400 block mt-1">Inclusive of active files</span>
            </div>
            <div className="bg-white border rounded-xl p-4 shadow-3xs">
              <span className="text-[9px] font-bold text-success-700 font-mono tracking-wider block mb-1">APPROVED</span>
              <span className="text-2xl font-black text-success-700 font-mono">112</span>
              <span className="text-[10px] text-success-700 block mt-1">✓ Logged audit complete</span>
            </div>
            <div className="bg-white border rounded-xl p-4 shadow-3xs">
              <span className="text-[9px] font-bold text-warning-700 font-mono tracking-wider block mb-1">UNDER REVIEW</span>
              <span className="text-2xl font-black text-warning-700 font-mono">24</span>
              <span className="text-[10px] text-warning-700 block mt-1">⚠ OCR matches verified</span>
            </div>
            <div className="bg-white border rounded-xl p-4 shadow-3xs">
              <span className="text-[9px] font-bold text-danger-700 font-mono tracking-wider block mb-1">MONITORED BREACHES</span>
              <span className="text-2xl font-black text-danger-700 font-mono">12</span>
              <span className="text-[10px] text-danger-700 block mt-1">⚠ Early Warning high-risk status</span>
            </div>
          </div>

          <div className="bg-white border border-neutral-300 rounded-xl overflow-hidden shadow-xs">
            <div className="p-4 border-b bg-neutral-50/50 font-bold text-neutral-805">Active Statement Files Directory</div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-neutral-300 bg-neutral-50/30 text-neutral-405 font-mono text-[10px] uppercase tracking-wider">
                    <th className="p-4">Customer Name</th>
                    <th className="p-4">Sector</th>
                    <th className="p-4">Fiscal Year</th>
                    <th className="p-4">Current Ratio</th>
                    <th className="p-4">Debt / Equity</th>
                    <th className="p-4">CRG status</th>
                    <th className="p-4">Audit State</th>
                    <th className="p-4 text-right">Credit audit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {statements.map(s => (
                    <tr 
                      key={s.id}
                      onClick={() => { setSelectedStatement(s); setActiveTab("credit"); }}
                      className="hover:bg-primary-100/30 transition-colors cursor-pointer"
                    >
                      <td className="p-4 font-bold text-neutral-905">{s.customerName}</td>
                      <td className="p-4 font-semibold text-neutral-600">{s.sector}</td>
                      <td className="p-4 font-mono font-medium text-neutral-500">{s.financialYear}</td>
                      <td className="p-4 font-mono font-bold text-neutral-800">{s.ratios.currentRatio}</td>
                      <td className="p-4 font-mono font-bold text-neutral-850">{s.ratios.debtToEquity}</td>
                      <td className="p-4 font-mono">
                        <span className="bg-neutral-100 font-bold px-2 py-0.5 rounded text-neutral-700">{s.crgGrade}</span>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1.5 font-bold uppercase text-[9px] px-2 py-0.5 rounded-full
                          ${s.status === "Approved" ? "bg-success-100 text-success-700" : ""}
                          ${s.status === "Under Review" ? "bg-warning-100 text-warning-700" : ""}
                          ${s.status === "Flagged" ? "bg-danger-100 text-danger-700" : ""}
                        `}>
                          <span className={`w-1.5 h-1.5 rounded-full
                            ${s.status === "Approved" ? "bg-success-700" : ""}
                            ${s.status === "Under Review" ? "bg-warning-750" : ""}
                            ${s.status === "Flagged" ? "bg-danger-750 animate-pulse" : ""}
                          `} />
                          {s.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button className="px-2.5 py-1 bg-white border border-neutral-300 hover:border-primary-500 rounded text-primary-850 font-bold">
                          Configure worksheet
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TABS CONTAINER 2: EFIN-02 THREE-PANEL DESIGN WORKSPACE (SPECIFICATION PAGES 42-43) */}
      {activeTab === "credit" && selectedStatement && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start h-[700px] overflow-hidden">
          
          {/* Panel A: Collapsible left financials sheet (35% width) */}
          <div className={`bg-white border border-neutral-300 rounded-xl h-full flex flex-col justify-between transition-all duration-300
            ${leftPanelCollapsed ? "lg:col-span-1 p-3" : "lg:col-span-4 p-5"}`}
          >
            {leftPanelCollapsed ? (
              <div className="flex flex-col items-center gap-6 text-neutral-400">
                <button onClick={() => setLeftPanelCollapsed(false)} className="p-1 rounded bg-neutral-100 text-neutral-700 font-bold hover:bg-neutral-200">
                  ▶
                </button>
                <div className="text-[9px] font-bold uppercase font-mono tracking-widest text-center transform rotate-95 mt-10 whitespace-nowrap">
                  Financials sheet
                </div>
              </div>
            ) : (
              <div className="flex flex-col justify-between h-full space-y-4">
                <div className="space-y-4 overflow-y-auto pr-1">
                  <div className="flex items-center justify-between border-b pb-2">
                    <div>
                      <p className="text-[9px] font-bold text-neutral-400 font-mono">EFIN-02 WORKSPACE</p>
                      <h3 className="text-sm font-bold text-neutral-900 truncate max-w-[200px]">{selectedStatement.customerName}</h3>
                    </div>
                    <button onClick={() => setLeftPanelCollapsed(true)} className="p-1 rounded hover:bg-neutral-100 text-neutral-500">
                      ◀ Collapse
                    </button>
                  </div>

                  {/* Versions selection dropdown */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-neutral-400 font-semibold block uppercase">Dossier active version:</span>
                    <select className="w-full text-xs h-8 px-2 bg-neutral-50 border rounded font-mono">
                      <option>v1.4 - Reviewed by AI OCR (Pending CRM Approval)</option>
                      <option>v1.3 - Audited files submitted by RM Rafiq</option>
                      <option>v1.2 - Direct customer web portal ingest</option>
                    </select>
                  </div>

                  {/* Editable Balance sheet ledger inputs with automatic recalculation */}
                  <div className="space-y-3 pt-3 border-t">
                    <p className="font-extrabold text-neutral-850 uppercase tracking-widest text-[9px]">A: Assets Balance sheet (BDT)</p>
                    
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between font-bold mb-1 col-span-2 text-neutral-700">Cash reserves:</div>
                        <input 
                          type="number" 
                          value={selectedStatement.balanceSheet.cash} 
                          onChange={(e) => handleFinancialFieldChange("balanceSheet", "cash", parseInt(e.target.value) || 0)}
                          className="w-full h-8 px-2 border rounded font-mono text-neutral-800" 
                        />
                      </div>

                      <div>
                        <div className="flex justify-between font-bold mb-1 col-span-2 text-neutral-700">Accounts receivable:</div>
                        <input 
                          type="number" 
                          value={selectedStatement.balanceSheet.accountsReceivable} 
                          onChange={(e) => handleFinancialFieldChange("balanceSheet", "accountsReceivable", parseInt(e.target.value) || 0)}
                          className="w-full h-8 px-2 border rounded font-mono text-neutral-800" 
                        />
                      </div>

                      <div>
                        <div className="flex justify-between font-bold mb-1 col-span-2 text-neutral-700">Inventory value:</div>
                        <input 
                          type="number" 
                          value={selectedStatement.balanceSheet.inventory} 
                          onChange={(e) => handleFinancialFieldChange("balanceSheet", "inventory", parseInt(e.target.value) || 0)}
                          className="w-full h-8 px-2 border rounded font-mono text-neutral-800" 
                        />
                      </div>
                    </div>
                  </div>

                  {/* Liabilities Balance sheet inputs */}
                  <div className="space-y-2 pt-3 border-t">
                    <p className="font-extrabold text-neutral-850 uppercase tracking-widest text-[9px]">B: Liabilities Balance sheet (BDT)</p>
                    
                    <div>
                      <div className="flex justify-between font-bold mb-1 col-span-2 text-neutral-700">Short-term liabilities:</div>
                      <input 
                        type="number" 
                        value={selectedStatement.balanceSheet.shortTermLiabilities} 
                        onChange={(e) => handleFinancialFieldChange("balanceSheet", "shortTermLiabilities", parseInt(e.target.value) || 0)}
                        className="w-full h-8 px-2 border rounded font-mono text-danger-700" 
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-bold mb-1 col-span-2 text-neutral-700">Equity capital reserves:</div>
                      <input 
                        type="number" 
                        value={selectedStatement.balanceSheet.equity} 
                        onChange={(e) => handleFinancialFieldChange("balanceSheet", "equity", parseInt(e.target.value) || 0)}
                        className="w-full h-8 px-2 border rounded font-mono text-neutral-800" 
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t bg-neutral-50 p-2.5 rounded font-mono text-[9px] text-neutral-500">
                  ★ Updating values re-evaluates ratios, rating grade, & risk metrics dynamically in Realtime!
                </div>
              </div>
            )}
          </div>

          {/* Panel B: Center metrics dashboard & waterfall diagram (40% width) */}
          <div className={`bg-white border border-neutral-300 rounded-xl h-full p-5 space-y-6 overflow-y-auto
            ${leftPanelCollapsed ? "lg:col-span-7" : "lg:col-span-5"}`}
          >
            <div>
              <p className="text-[10px] font-mono font-bold text-neutral-400">RATIO SUITE AND scorecards</p>
              <h3 className="text-sm font-extrabold text-neutral-900 mt-0.5">Credit Risk Grading benchmarks</h3>
            </div>

            {/* Ratios results cards with benchmark gauges */}
            <div className="grid grid-cols-2 gap-4">
              
              <div className="p-4 border rounded-xl bg-neutral-50 space-y-2 relative">
                <span className="text-[9px] font-bold text-neutral-400 block font-mono">CURRENT LIQUIDITY</span>
                <span className="text-xl font-bold font-mono text-neutral-900 block">{selectedStatement.ratios.currentRatio}</span>
                <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${selectedStatement.ratios.currentRatio > 1.5 ? "bg-success-700" : "bg-warning-700"}`} style={{ width: `${Math.min(selectedStatement.ratios.currentRatio * 30, 100)}%` }} />
                </div>
                <span className="text-[9px] text-neutral-450 block">BB safety margin target &gt; 1.5</span>
              </div>

              <div className="p-4 border rounded-xl bg-neutral-50 space-y-2 relative">
                <span className="text-[9px] font-bold text-neutral-400 block font-mono">DEBT-TO-EQUITY</span>
                <span className="text-xl font-bold font-mono text-neutral-900 block">{selectedStatement.ratios.debtToEquity}</span>
                <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${selectedStatement.ratios.debtToEquity < 2.5 ? "bg-success-700" : "bg-danger-700 animate-pulse"}`} style={{ width: `${Math.min(selectedStatement.ratios.debtToEquity * 20, 100)}%` }} />
                </div>
                <span className="text-[9px] text-neutral-450 block">BB safety margin target &lt; 2.5</span>
              </div>

            </div>

            {/* Scorecard radar matrix values */}
            <div className="border border-neutral-300 p-4 rounded-xl bg-neutral-50/50 space-y-3">
              <h4 className="font-bold text-neutral-800 uppercase tracking-widest text-[9px] font-mono mb-2">Scorecard matrix weighting counts</h4>
              
              <div className="space-y-1.5 font-semibold text-neutral-700">
                <div className="flex justify-between items-center bg-white p-2 rounded border">
                  <span>Financial risk (weight 50)</span>
                  <span className="font-mono text-success-800">42 / 50</span>
                </div>
                <div className="flex justify-between items-center bg-white p-2 rounded border">
                  <span>Business/Industry sector (weight 10)</span>
                  <span className="font-mono text-success-800">8 / 10</span>
                </div>
                <div className="flex justify-between items-center bg-white p-2 rounded border">
                  <span>Credit management quality (weight 10)</span>
                  <span className="font-mono text-warning-700">6 / 10</span>
                </div>
              </div>
            </div>

            {/* Simulated DSCR Waterfall chart */}
            <div className="border border-neutral-300 p-4 rounded-xl space-y-4">
              <span className="text-[9px] font-bold text-neutral-400 font-mono tracking-widest block uppercase">DSCR Debt-service Waterfall Flow (Lakh BDT)</span>
              
              <div className="h-40 w-full bg-neutral-50 border p-4 rounded flex items-end justify-between text-center font-mono text-[9px] gap-2">
                <div className="flex flex-col items-center gap-1 flex-1">
                  <span className="text-neutral-500">480</span>
                  <div className="w-full bg-primary-900 rounded-t" style={{ height: "100px" }} />
                  <span className="text-neutral-400 whitespace-nowrap overflow-hidden text-ellipsis w-8" title="Gross Revenue">Reven</span>
                </div>

                <div className="flex flex-col items-center gap-1 flex-1">
                  <span className="text-neutral-500">-312</span>
                  <div className="w-full bg-danger-700 rounded-t" style={{ height: "65px" }} />
                  <span className="text-neutral-400 whitespace-nowrap overflow-hidden text-ellipsis w-8" title="Cost of Goods Sold">COGS</span>
                </div>

                <div className="flex flex-col items-center gap-1 flex-1">
                  <span className="text-neutral-500">168</span>
                  <div className="w-full bg-success-700 rounded-t" style={{ height: "35px" }} />
                  <span className="text-neutral-400 whitespace-nowrap text-ellipsis w-8 overflow-hidden" title="EBIT Margin">EBIT</span>
                </div>

                <div className="flex flex-col items-center gap-1 flex-1">
                  <span className="text-neutral-500">-18</span>
                  <div className="w-full bg-neutral-400 rounded-t" style={{ height: "10px" }} />
                  <span className="text-neutral-450 whitespace-nowrap text-ellipsis w-8 overflow-hidden" title="Annual interest service">Inter</span>
                </div>
              </div>
            </div>

          </div>

          {/* Panel C: Right panel metrics, AI insights, Sensitivity, Decisions (25% width) */}
          <div className="lg:col-span-3 bg-white border border-neutral-300 rounded-xl h-full p-5 flex flex-col justify-between">
            <div className="space-y-4 overflow-y-auto pr-1">
              <div>
                <p className="text-[9px] font-mono font-bold text-neutral-400">INTELLIGENT CREDITS COGNITIVE</p>
                <h3 className="text-sm font-extrabold text-neutral-950 mt-0.5">AI Insights & Decisions</h3>
              </div>

              {/* AI Insights list */}
              <div className="space-y-3">
                <p className="text-[10px] font-mono uppercase text-neutral-400">Latest analysis reports:</p>
                
                <div className="p-3 bg-amber-100/35 border border-amber-300 rounded-lg space-y-1 text-neutral-850">
                  <p className="font-extrabold flex items-center gap-1"><AlertTriangle className="w-4 h-4 text-warning-700" /> Leverage concerns</p>
                  <p className="text-[10px] text-neutral-600 leading-snug">D/E at {selectedStatement.ratios.debtToEquity} exceeds Bangladesh Bank benchmark of 1.5. Approve with guarantees.</p>
                </div>

                <div className="p-3 bg-primary-100/35 border border-primary-300 rounded-lg space-y-1 text-primary-850">
                  <p className="font-bold flex items-center gap-1">★ Liquidity healthy</p>
                  <p className="text-[10px] text-neutral-600 leading-snug">Current Ratio of {selectedStatement.ratios.currentRatio} indicates healthy cash safety cushions.</p>
                </div>
              </div>

              {/* Sensitivity metrics Card */}
              <div className="p-3 bg-neutral-50/50 border rounded-xl text-neutral-700 space-y-2">
                <span className="text-[11px] font-bold text-neutral-420 block font-mono">Sensitivity Analysis</span>
                <p className="text-[10px] leading-relaxed text-neutral-600">"If D/E ratio improves to 2.0, CRG rating score will increase to 75. If gross revenues drop 20%, CRG drops to 52."</p>
              </div>
            </div>

            {/* Decisions Controls bottom */}
            <div className="pt-4 border-t border-neutral-300 space-y-2">
              <button 
                onClick={() => {
                  showToast("Approved Credit File", "Sent recommendation to Head of CRM.", "success");
                  addAudit("Financials Sign-off", "Financials", selectedStatement.id, selectedStatement.customerName, "Favorable recommendation dispatched.");
                }}
                className="w-full h-10 bg-success-700 hover:bg-success-800 text-white font-extrabold rounded-lg text-xs"
              >
                Recommend Approval
              </button>
              <button 
                onClick={() => {
                  showToast("Declined recommendation saved", "Application files flagged in decline workspace.", "warning");
                }}
                className="w-full h-10 border border-neutral-300 text-neutral-700 hover:bg-neutral-100 rounded-lg font-bold"
              >
                Decline Application
              </button>
            </div>

          </div>
        </div>
      )}

      {/* TABS CONTAINER 3: EFIN-03 EARLY WARNING DASHBOARD (SPECIFICATION PAGES 44-45) */}
      {activeTab === "warning" && (
        <div className="space-y-6">
          <div className="bg-white border rounded-xl shadow-xs overflow-hidden">
            <div className="p-4 border-b bg-neutral-50/50 font-extrabold text-neutral-805">Monitoring breaches ledger</div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-neutral-300 bg-neutral-50/20 text-neutral-405 font-mono text-[10px] uppercase">
                    <th className="p-4">Applicant Name</th>
                    <th className="p-4">Facility Type</th>
                    <th className="p-4">Breached Indicator</th>
                    <th className="p-4">Register Value</th>
                    <th className="p-4">BB threshold Limit</th>
                    <th className="p-4 text-right">Escalation status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  <tr className="hover:bg-red-50 text-neutral-800">
                    <td className="p-4 font-bold">Baraka Rice Mill</td>
                    <td className="p-4">Project Silos Term</td>
                    <td className="p-4 font-bold text-danger-700">D/E Ratio exceedance</td>
                    <td className="p-4 font-mono font-bold text-neutral-900">3.07</td>
                    <td className="p-4 font-mono">2.50 maximum</td>
                    <td className="p-4 text-right">
                      <span className="bg-danger-100 text-danger-700 px-2 py-0.5 rounded font-bold uppercase text-[9px]">CRITICAL</span>
                    </td>
                  </tr>

                  <tr className="hover:bg-amber-50">
                    <td className="p-4 font-bold">Desh Garments Ltd</td>
                    <td className="p-4">Green Refinance Scheme</td>
                    <td className="p-4 font-semibold text-warning-700">Trade License ID mismatch</td>
                    <td className="p-4 font-mono">TR-2026-9011B</td>
                    <td className="p-4 font-mono">TR-2026-9011X match</td>
                    <td className="p-4 text-right">
                      <span className="bg-warning-100 text-warning-700 px-2 py-0.5 rounded font-bold uppercase text-[9px]">ACTION REQUIRED</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TABS CONTAINER 4: EFIN-04 PORTFOLIO ANALYTICS (SPECIFICATION PAGE 46) */}
      {activeTab === "portfolio" && (
        <div className="space-y-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Treemap sectors simulation */}
            <div className="lg:col-span-8 bg-white border border-neutral-300 rounded-xl p-5 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-neutral-900">Portfolio Composition Treemap</h3>
              
              <div className="grid grid-cols-12 h-64 gap-2 text-white font-mono text-[9px] font-black text-center">
                
                {/* Sector 1: Textile (45%) */}
                <div onClick={() => showToast("Sector Selected", "Displaying Textile company exposures.", "info")} className="col-span-6 bg-primary-900 hover:bg-primary-850 p-4 rounded-lg flex flex-col justify-between text-left cursor-pointer transition-all">
                  <span>TEXTILE MANUFACTURING</span>
                  <div>
                    <p className="text-sm">BDT 18.4 Crore</p>
                    <p className="text-white/50 text-[8px] mt-1 font-semibold">14 accounts • Average Grade: GD</p>
                  </div>
                </div>

                {/* Sector 2: Food & Beverage (30%) */}
                <div onClick={() => showToast("Sector Selected", "Displaying Food and Agriculture exposures.", "info")} className="col-span-4 bg-primary-700 hover:bg-primary-500 p-4 rounded-lg flex flex-col justify-between text-left cursor-pointer transition-all">
                  <span>FOOD & SILOS</span>
                  <div>
                    <p className="text-sm">BDT 12.1 Crore</p>
                    <p className="text-white/50 text-[8px] mt-1 font-semibold">8 accounts • Average Grade: ACCPT</p>
                  </div>
                </div>

                {/* Sector 3: Other industries (25%) */}
                <div className="col-span-2 grid grid-rows-2 gap-2">
                  <div className="bg-primary-500 rounded-lg p-2 flex flex-col justify-between text-left">
                    <span>AGRI</span>
                    <span className="text-[10px]">BDT 2.4 Cr</span>
                  </div>
                  <div className="bg-olive-750 bg-olive-700 rounded-lg p-2 flex flex-col justify-between text-left">
                    <span>RETAIL</span>
                    <span className="text-[10px]">BDT 1.1 Cr</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Recalculating stress scenario parameter sliders */}
            <div className="lg:col-span-4 bg-white border border-neutral-300 rounded-xl p-5 shadow-xs space-y-4">
              <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest font-mono block mb-1">STRESS TEST SCENARIO PANEL</span>
              <h3 className="text-sm font-bold text-neutral-900">What-if simulation calculator</h3>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="font-bold text-neutral-700 block">Select Macroeconomic Scenario:</label>
                  <select 
                    value={stressScenario}
                    onChange={(e) => handleScenarioChange(e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-neutral-300 rounded text-xs focus:outline-none"
                  >
                    <option value="Interest Rate Shock">Interest Rate Shock (+3% Lending policy rates expansion)</option>
                    <option value="Revenue Decline">Systemic Revenue Decline (-20% corporate exports volume)</option>
                    <option value="Sector Shock">Sector-Specific Shock (Raw cotton import price jump +50%)</option>
                  </select>
                </div>

                {/* Slider visualizer */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-bold text-neutral-600">
                    <span>Severity multiplier parameter:</span>
                    <span className="font-mono text-primary-800">{npaIncreaseRate}x</span>
                  </div>
                  <input 
                    type="range" 
                    min="1.0" 
                    max="5.0" 
                    step="0.1"
                    value={npaIncreaseRate}
                    onChange={(e) => setNpaIncreaseRate(parseFloat(e.target.value))}
                    className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary-700" 
                  />
                </div>

                {/* Simulated outputs boxes */}
                <div className="p-4 bg-neutral-50 rounded-xl space-y-2 border">
                  <p className="font-bold text-[9px] uppercase font-mono text-neutral-400">Projected Portfolio Impact:</p>
                  
                  <div className="flex justify-between items-center text-xs">
                    <span>Estimated NPA Increase:</span>
                    <span className="font-mono font-bold text-danger-750">+{ (1.2 * npaIncreaseRate).toFixed(2) }%</span>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span>Provisioning delta BDT:</span>
                    <span className="font-mono font-bold text-danger-700">+{ (2.4 * npaIncreaseRate).toFixed(1) } Lakh</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
