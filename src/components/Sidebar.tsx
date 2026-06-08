import React from "react";
import { useApp } from "../store";
import { 
  House, 
  UserCheck, 
  Banknote, 
  ChartLine, 
  FileText, 
  Users, 
  Folder, 
  CheckSquare, 
  ScrollText, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  ShieldAlert,
  LogOut
} from "lucide-react";

export const Sidebar: React.FC = () => {
  const { 
    activeRoute, 
    setActiveRoute, 
    sidebarCollapsed, 
    setSidebarCollapsed,
    currentUser,
    notifications,
    loans,
    statements
  } = useApp();

  // Badge calculations
  const pendingKYC = 12; // Form design stats
  const pendingLoans = loans.filter(l => l.status === "Doc Review" || l.status === "Credit Analysis" || l.status === "Submitted" || l.status === "Approval").length;
  const earlyWarnings = statements.filter(s => s.status === "Flagged").length;
  const approvalsQueue = 8; // Simulated Approval Queue item count from document

  // Navigation schema match: Menu items exactly specified in Design Document table of page 9:
  const menuItems = [
    { item: "Home", icon: House, route: "/dashboard", badge: null, visibleTo: ["All"] },
    { item: "eKYC", icon: UserCheck, route: "/ekyc", badge: pendingKYC, visibleTo: ["All"] },
    { item: "eLoan", icon: Banknote, route: "/eloan", badge: pendingLoans, visibleTo: ["All"] },
    { item: "eFinancials", icon: ChartLine, route: "/efinancials", badge: earlyWarnings > 0 ? earlyWarnings : null, badgeColor: "bg-warning-700", visibleTo: ["CRM Manager", "Bank Admin", "Auditor"] },
    { item: "Reports", icon: FileText, route: "/reports", badge: null, visibleTo: ["CRM Manager", "Bank Admin", "Compliance Officer", "Auditor"] },
    { item: "Customers", icon: Users, route: "/customers", badge: null, visibleTo: ["All"] },
  ];

  const adminItems = [
    { item: "Documents", icon: Folder, route: "/documents", badge: null, visibleTo: ["All"] },
    { item: "Approvals", icon: CheckSquare, route: "/approvals", badge: approvalsQueue, visibleTo: ["CRM Manager", "Bank Admin", "Compliance Officer"] },
    { item: "Audit Trail", icon: ScrollText, route: "/audit", badge: null, visibleTo: ["Bank Admin", "Compliance Officer", "Auditor"] },
    { item: "Admin Console", icon: Settings, route: "/settings", badge: null, visibleTo: ["Bank Admin"] },
  ];

  const isVisible = (visibleRoles: string[]) => {
    if (visibleRoles.includes("All")) return true;
    return visibleRoles.includes(currentUser.role);
  };

  const renderNavButton = (item: string, Icon: any, route: string, badge: number | null, badgeColor?: string) => {
    const isActive = activeRoute === route || (route !== "/dashboard" && activeRoute.startsWith(route));
    return (
      <button
        key={route}
        id={`sidebar-item-${item.toLowerCase().replace(" ", "-")}`}
        onClick={() => setActiveRoute(route)}
        className={`w-full flex items-center gap-3 h-12 px-4 rounded-md transition-all text-left relative overflow-hidden group
          ${isActive 
            ? "border-l-4 border-primary-500 bg-white/10 text-white font-medium shadow-sm" 
            : "text-white/70 hover:bg-white/5 hover:text-white"
          }`}
      >
        <Icon className={`w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-105 ${isActive ? "text-primary-500" : ""}`} />
        
        {!sidebarCollapsed && (
          <span className="text-[13px] tracking-wide truncate transition-opacity duration-200">
            {item}
          </span>
        )}

        {badge && !sidebarCollapsed && (
          <span className={`absolute right-4 px-1.5 py-0.5 rounded-full text-[10px] font-bold text-white min-w-5 text-center
            ${badgeColor ? badgeColor : "bg-danger-700"}`}>
            {badge}
          </span>
        )}
        
        {sidebarCollapsed && badge && (
          <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-danger-700" />
        )}

        {sidebarCollapsed && (
          <div className="absolute left-[72px] bg-neutral-900 text-white text-[11px] font-medium py-1.5 px-3 rounded shadow-md border border-neutral-800 opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-50">
            {item} {badge ? `(${badge})` : ""}
          </div>
        )}
      </button>
    );
  };

  return (
    <aside 
      id="global-sidebar"
      className={`fixed top-0 left-0 bg-primary-900 border-r border-primary-800 text-white flex flex-col transition-all duration-300 ease-in-out h-screen z-40
        ${sidebarCollapsed ? "w-[72px]" : "w-[260px]"}`}
    >
      {/* Logo Area */}
      <div 
        id="sidebar-logo-area"
        className="h-[72px] flex items-center justify-between px-4 border-b border-white/10 flex-shrink-0"
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-lg bg-primary-700 flex items-center justify-center p-1 font-bold text-white text-xl shadow-md border border-primary-500">
            RX
          </div>
          {!sidebarCollapsed && (
            <div className="flex flex-col select-none">
              <span className="font-bold text-lg tracking-wider text-white font-sans">RIVEX</span>
              <span className="text-[10px] text-white/50 -mt-1 font-mono uppercase">Banking CRM SaaS</span>
            </div>
          )}
        </div>

        {/* Toggle Collapse Button */}
        {!sidebarCollapsed && (
          <button 
            id="btn-collapse-sidebar"
            onClick={() => setSidebarCollapsed(true)}
            className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/70 hover:text-white"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
        {sidebarCollapsed && (
          <button 
            id="btn-expand-sidebar"
            onClick={() => setSidebarCollapsed(false)}
            className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/70 hover:text-white mx-auto"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Module Navigation */}
      <div className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
        {menuItems.filter(item => isVisible(item.visibleTo)).map(item => (
          renderNavButton(item.item, item.icon, item.route, item.badge)
        ))}

        {/* Section Divider */}
        <div className="my-4 border-t border-white/5 mx-2" />

        <div className="space-y-1">
          {!sidebarCollapsed && <span className="text-[10px] text-white/30 px-3 uppercase tracking-wider font-semibold block mb-2">SYSTEM ADMIN</span>}
          {adminItems.filter(item => isVisible(item.visibleTo)).map(item => (
            renderNavButton(item.item, item.icon, item.route, item.badge)
          ))}
        </div>
      </div>

      {/* Footer Items */}
      <div className="p-3 border-t border-white/10 bg-black/10 flex-shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <img 
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-10 h-10 rounded-full border-2 border-primary-500 object-cover"
            referrerPolicy="no-referrer"
          />
          {!sidebarCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold truncate text-white">{currentUser.name}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary-300 animate-pulse" />
                <span className="text-[10px] text-white/60 truncate font-mono uppercase tracking-wider bg-white/10 px-1 py-0.5 rounded">{currentUser.role}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
