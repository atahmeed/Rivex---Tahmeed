import React, { useState } from "react";
import { useApp } from "../store";
import { 
  Check, 
  Trash2, 
  ArrowLeft, 
  User, 
  Sliders, 
  SlidersHorizontal,
  Workflow, 
  Activity, 
  Lock, 
  ShieldCheck, 
  Compass, 
  Building,
  Key,
  Database,
  CloudLightning,
  Eye,
  Settings
} from "lucide-react";

export const AdminConsole: React.FC = () => {
  const { showToast, addAudit } = useApp();

  const [activeTab, setActiveTab] = useState<"matrix" | "thresholds" | "integrations" | "branding">("matrix");

  // Authority matrix editing state (Page 64 specification)
  const [matrixData, setMatrixData] = useState([
    { role: "Relationship Manager (RM)", wc: "Up to BDT 10 Lakh", term: "No Authority", sustainable: "Up to BDT 20 Lakh" },
    { role: "Credit Manager", wc: "Up to BDT 50 Lakh", term: "Up to BDT 25 Lakh", sustainable: "Up to BDT 50 Lakh" },
    { role: "Branch Manager", wc: "Up to BDT 2 Crore", term: "Up to BDT 1 Crore", sustainable: "Up to BDT 2 Crore" },
    { role: "Head of CRM", wc: "Unlimited", term: "Unlimited", sustainable: "Unlimited" }
  ]);

  const handleCellEdit = (index: number, column: "wc" | "term" | "sustainable", value: string) => {
    setMatrixData(prev => prev.map((item, idx) => {
      if (idx === index) {
        return { ...item, [column]: value };
      }
      return item;
    }));
  };

  const handleSaveMatrix = () => {
    showToast("Authority matrix updated", "Policies synchronized across LDAP directory.", "success");
    addAudit(
      "Modify Authority Matrix",
      "Configuration",
      "SYS-MATRIX-POL",
      "LDAP matrix credentials",
      "Branch-wide lending approval floors updated dynamically."
    );
  };

  // Thresholds state (Page 68 specification)
  const [cottageCeiling, setCottageCeiling] = useState("10,000,000");
  const [microCeiling, setMicroCeiling] = useState("50,000,000");
  const [smallCeiling, setSmallCeiling] = useState("200,000,000");

  const resetToBangladeshBankDefaults = () => {
    setCottageCeiling("10,000,500");
    setMicroCeiling("50,000,000");
    setSmallCeiling("200,500,000");
    showToast("Defaults Restored", "Ceilings synchronized with latest Bangladesh Bank regulatory guidelines.", "info");
  };

  return (
    <div className="p-6 max-w-[1600px] mx-auto animate-fade-in space-y-6 text-xs text-neutral-800">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-neutral-900 font-sans flex items-center gap-2">
            Bank Admin Console
          </h1>
          <p className="text-neutral-500 mt-1">
            Visible to Bank Admin role only. Configure thresholds, credit compliance score sliders, brand colors, and NID integrations.
          </p>
        </div>

        <div className="flex bg-neutral-200 p-1 rounded-lg text-neutral-700 font-bold self-start md:self-auto shadow-3xs">
          {(["matrix", "thresholds", "integrations", "branding"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded transition-all uppercase tracking-wider text-[10px]
                ${activeTab === tab 
                  ? "bg-primary-900 text-white shadow-3xs font-extrabold" 
                  : "hover:text-neutral-800"
                }`}
            >
              {tab === "matrix" ? "Authority Limits Matrix" : tab === "thresholds" ? "Thresholds & ceilings" : tab === "integrations" ? "API Connections" : "Brand Identity"}
            </button>
          ))}
        </div>
      </div>

      {/* TAB A: AUTHORITY MATRIX TABLE (INTERACTIVE CELL EDITOR PAGE 64) */}
      {activeTab === "matrix" && (
        <div className="space-y-6">
          <div className="bg-white border rounded-xl overflow-hidden shadow-xs">
            <div className="p-4 border-b bg-neutral-50/50 flex justify-between items-center font-bold text-neutral-850">
              <span className="flex items-center gap-1.5"><SlidersHorizontal className="w-4 h-4 text-primary-900" /> Executive lending caps by Role and Loan Product</span>
              <button 
                onClick={handleSaveMatrix}
                className="px-3.5 py-1.5 bg-primary-700 hover:bg-primary-500 text-white rounded font-bold text-xs"
              >
                SAVE MATRIX CHANGES
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b bg-neutral-50 text-neutral-450 font-mono text-[10px] uppercase tracking-wider">
                    <th className="p-4">Assigned Role</th>
                    <th className="p-4">Working capital limit</th>
                    <th className="p-4">Industrial Term limit</th>
                    <th className="p-4">Sustainable Refinance limit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-neutral-800">
                  {matrixData.map((item, idx) => (
                    <tr key={idx} className="hover:bg-neutral-50/50">
                      <td className="p-4 font-bold text-neutral-800 bg-neutral-50/30 w-[240px]">{item.role}</td>
                      <td className="p-3">
                        <input 
                          type="text" 
                          value={item.wc} 
                          onChange={(e) => handleCellEdit(idx, "wc", e.target.value)}
                          className="w-full h-8 px-2 bg-transparent border-b border-transparent focus:border-primary-700 hover:bg-neutral-100/50 font-bold focus:bg-white text-neutral-850" 
                        />
                      </td>
                      <td className="p-3">
                        <input 
                          type="text" 
                          value={item.term} 
                          onChange={(e) => handleCellEdit(idx, "term", e.target.value)}
                          className="w-full h-8 px-2 bg-transparent border-b border-transparent focus:border-primary-700 hover:bg-neutral-100/50 font-bold focus:bg-white text-neutral-850" 
                        />
                      </td>
                      <td className="p-3">
                        <input 
                          type="text" 
                          value={item.sustainable} 
                          onChange={(e) => handleCellEdit(idx, "sustainable", e.target.value)}
                          className="w-full h-8 px-2 bg-transparent border-b border-transparent focus:border-primary-700 hover:bg-neutral-100/50 font-bold focus:bg-white text-neutral-80s" 
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 border-t bg-neutral-100 text-[10px] text-neutral-500 font-mono">
              ★ To authorize an executive override, click inside the target grid cells and customize thresholds directly. Changes demand automatic LDAP check.
            </div>
          </div>
        </div>
      )}

      {/* TAB B: THRESHOLDS & CEILINGS (PAGE 68 SPECIFICATION) */}
      {activeTab === "thresholds" && (
        <div className="space-y-6 max-w-xl bg-white border border-neutral-300 rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center border-b pb-3 mb-4">
            <h3 className="font-bold text-neutral-900 text-sm">Bangladesh Bank Cottage & Micro ceilings</h3>
            <button 
              onClick={resetToBangladeshBankDefaults}
              className="text-xs text-primary-700 font-bold hover:underline"
            >
              Restore circular BB Defaults
            </button>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="font-bold text-neutral-700 block">Cottage Industry Lending ceiling (BDT):</label>
              <input 
                type="text" 
                value={cottageCeiling} 
                onChange={(e) => setCottageCeiling(e.target.value)}
                className="w-full h-10 px-3 border rounded text-xs font-mono text-neutral-850" 
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-neutral-700 block">Micro Industry Lending ceiling (BDT):</label>
              <input 
                type="text" 
                value={microCeiling} 
                onChange={(e) => setMicroCeiling(e.target.value)}
                className="w-full h-10 px-3 border rounded text-xs font-mono text-neutral-850" 
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-neutral-700 block">Small Industry Lending ceiling (BDT):</label>
              <input 
                type="text" 
                value={smallCeiling} 
                onChange={(e) => setSmallCeiling(e.target.value)}
                className="w-full h-10 px-3 border rounded text-xs font-mono text-neutral-850" 
              />
            </div>

            <button 
              onClick={() => {
                showToast("Ceilings Saved", "Updated lending matrix parameters on core ledger successfully.", "success");
                addAudit("Update Threshold Floors", "Configuration", "CEILINGS-LEDGER", "BB Matrices ceilings", "Manual Cottage Industry and Micro matrix levels updated.");
              }}
              className="w-full h-10 bg-primary-700 hover:bg-primary-500 text-white font-extrabold rounded-lg transition-colors flex items-center justify-center gap-1.5"
            >
              SAVE MATRIX POLICIES
            </button>
          </div>
        </div>
      )}

      {/* TAB C: API INTEGRATIONS AND CONNECTION GRIDS (PAGE 69 SPECIFICATION) */}
      {activeTab === "integrations" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: NID verification */}
            <div className="bg-white border rounded-xl p-5 shadow-3xs space-y-4 relative">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono bg-success-100 text-success-800 px-2 py-0.5 rounded font-bold">API ACTIVE</span>
                <span className="w-2.5 h-2.5 rounded-full bg-success-700 animate-pulse" />
              </div>
              <div>
                <h4 className="font-bold text-neutral-900 text-sm">Bangladesh Election Commission</h4>
                <p className="text-neutral-500 mt-1">NID verification engine (EC NIDW). Automated citizens identity matching.</p>
              </div>
              <div className="pt-3 border-t flex justify-between text-[10px] font-bold text-neutral-450">
                <span>Response latency: 240ms</span>
                <span>Calls today: 24</span>
              </div>
            </div>

            {/* Card 2: Core Banking system */}
            <div className="bg-white border rounded-xl p-5 shadow-3xs space-y-4 relative">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono bg-success-100 text-success-800 px-2 py-0.5 rounded font-bold">BATCH SFTP CONNECTED</span>
                <span className="w-2.5 h-2.5 rounded-full bg-success-700" />
              </div>
              <div>
                <h4 className="font-bold text-neutral-900 text-sm">Core Banking System (CBS)</h4>
                <p className="text-neutral-500 mt-1">Automatic overnight synchronization of disbursed facility balances ledgers.</p>
              </div>
              <div className="pt-3 border-t flex justify-between text-[10px] font-bold text-neutral-450">
                <span>Last sync: Today 04:00 AM</span>
                <span>Matches: 100.0%</span>
              </div>
            </div>

            {/* Card 3: CIB database */}
            <div className="bg-white border rounded-xl p-5 shadow-3xs space-y-4 relative">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono bg-warning-100 text-warning-700 px-2 py-0.5 rounded font-bold">LATENCY WARNING</span>
                <span className="w-2.5 h-2.5 rounded-full bg-warning-700" />
              </div>
              <div>
                <h4 className="font-bold text-neutral-900 text-sm">Credit Information Bureau (CIB)</h4>
                <p className="text-neutral-500 mt-1">Queries outstanding credit levels of applicants across other retail banks.</p>
              </div>
              <div className="pt-3 border-t flex justify-between text-[10px] font-bold text-neutral-450">
                <span>Response latency: 2200ms</span>
                <span>Sync errors: 1.4%</span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB D: BRAND IDENTITY CUSTOMIZATION (PAGE 71 SPECIFICATION) */}
      {activeTab === "branding" && (
        <div className="bg-white border text-xs text-neutral-800 p-6 rounded-xl space-y-6 max-w-xl shadow-3xs">
          <div>
            <h3 className="text-sm font-extrabold text-neutral-905 border-b pb-2">Tenant branding customizations</h3>
            <p className="text-neutral-500 mt-1">Modify color scheme templates dynamically. (Enterprise only)</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="font-bold text-neutral-700 block">Core brand primary CSS color (Forest):</label>
              <div className="flex gap-2">
                <span className="w-10 h-10 rounded border bg-primary-900 border-neutral-300 inline-block flex-shrink-0" />
                <input type="text" defaultValue="#2D4A2B" className="flex-1 px-3 border rounded text-xs font-mono h-10 focus:outline-none" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-neutral-700 block">Active focus brand color (Leaf):</label>
              <div className="flex gap-2">
                <span className="w-10 h-10 rounded border bg-primary-700 border-neutral-300 inline-block flex-shrink-0" />
                <input type="text" defaultValue="#5A8050" className="flex-1 px-3 border rounded text-xs font-mono h-10 focus:outline-none" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-neutral-700 block">Custom corporate domain URL:</label>
              <input type="text" defaultValue="crm.primebank.com.bd" className="w-full h-10 px-3 border rounded text-xs font-mono" />
            </div>

            <button 
              onClick={() => showToast("Branding synchronised", "Corporate colors active across all regional portals.", "success")}
              className="w-full h-10 bg-primary-700 hover:bg-primary-500 text-white font-extrabold rounded-lg text-xs"
            >
              SAVE TENANT STYLE THEME
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
