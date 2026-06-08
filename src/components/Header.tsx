import React, { useState, useEffect } from "react";
import { useApp, NotificationItem } from "../store";
import { 
  Bell, 
  Search, 
  Plus, 
  Globe, 
  ChevronDown, 
  User, 
  Settings, 
  LogOut, 
  HelpCircle,
  X,
  Check,
  Building,
  Sliders,
  CheckCircle,
  AlertTriangle,
  FolderLock
} from "lucide-react";

interface HeaderProps {
  onOpenSearch?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const { 
    currentUser, 
    setCurrentUser, 
    users, 
    sidebarCollapsed,
    notifications,
    setNotifications,
    activeRoute,
    setActiveRoute,
    showToast
  } = useApp();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [activeNotificationTab, setActiveNotificationTab] = useState<"All" | "Action" | "Updates" | "System">("All");

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleRoleSwap = (userId: string) => {
    const selected = users.find(u => u.id === userId);
    if (selected) {
      setCurrentUser(selected);
      showToast(
        "User Role Swapped", 
        `Now acting as ${selected.name} (${selected.role})`, 
        "success"
      );
      setProfileDropdownOpen(false);
    }
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    showToast("Notifications Checked", "Marked all notifications as read.", "info");
  };

  const clearNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Keyboard shortcut listener for global search (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onOpenSearch?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onOpenSearch]);

  // Keyboard listener for Escape key to close notifications slideover & profile dropdown
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setNotificationsOpen(false);
        setProfileDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const getBreadcrumbs = () => {
    // Basic route parsing
    const parts = activeRoute.split("/").filter(Boolean);
    if (parts.length === 0) return ["Home"];
    
    return ["Home", ...parts.map(p => {
      if (p === "ekyc") return "eKYC Module";
      if (p === "eloan") return "eLoan Pipeline";
      if (p === "efinancials") return "eFinancials Hub";
      if (p === "admin") return "Admin Console";
      if (p === "audit") return "Audit Logs";
      if (p === "reports") return "Reports Archive";
      if (p === "documents") return "Documents Library";
      if (p === "customers") return "Customers Master";
      if (p === "approvals") return "Approval Queue";
      return p.charAt(0).toUpperCase() + p.slice(1);
    })];
  };

  const getNotificationIcon = (type: NotificationItem["type"]) => {
    switch (type) {
      case "success": return <CheckCircle className="w-5 h-5 text-success-700" />;
      case "warning": return <AlertTriangle className="w-5 h-5 text-warning-700" />;
      case "error": return <AlertTriangle className="w-5 h-5 text-danger-700" />;
      default: return <HelpCircle className="w-5 h-5 text-info-700" />;
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeNotificationTab === "All") return true;
    if (activeNotificationTab === "Action") return n.isActionable;
    if (activeNotificationTab === "Updates") return n.type === "success" || n.type === "info";
    if (activeNotificationTab === "System") return n.type === "warning";
    return true;
  });

  return (
    <>
      <header 
        id="global-header"
        className={`fixed top-0 right-0 h-16 bg-white border-b border-neutral-300 flex items-center justify-between px-4 md:px-6 z-30 transition-all duration-300
          ${sidebarCollapsed ? "left-[72px]" : "left-[72px] md:left-[260px]"}`}
      >
        {/* Breadcrumb / Page Context */}
        <div id="header-breadcrumbs" className="flex items-center gap-1 sm:gap-1.5 text-xs md:text-sm font-medium max-w-[120px] sm:max-w-xs md:max-w-none truncate">
          {getBreadcrumbs().map((crumb, idx, arr) => {
            const isLast = idx === arr.length - 1;
            return (
              <React.Fragment key={crumb}>
                {idx > 0 && <span className="text-neutral-450 font-mono text-[10px] hidden sm:inline">/</span>}
                <span className={`${isLast ? "text-primary-800 font-bold tracking-tight" : "text-neutral-500 hover:underline cursor-pointer hidden sm:inline"}`}
                  onClick={() => {
                    if (!isLast) {
                      if (crumb.includes("Home")) setActiveRoute("/dashboard");
                      else if (crumb.includes("eKYC")) setActiveRoute("/ekyc");
                      else if (crumb.includes("Loan")) setActiveRoute("/eloan");
                      else if (crumb.includes("Financials")) setActiveRoute("/efinancials");
                    }
                  }}
                >
                  {crumb}
                </span>
                {isLast && (
                  <span className="text-primary-800 font-bold sm:hidden truncate">
                    {crumb}
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Global Search Input Trigger */}
        <div 
          onClick={onOpenSearch}
          className="hidden md:flex items-center gap-3 w-[240px] lg:w-[400px] h-10 px-4 bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 rounded-lg text-neutral-500 hover:text-neutral-700 cursor-pointer transition-colors"
        >
          <Search className="w-4 h-4" />
          <span className="text-xs flex-1 text-left">Search customers, apps, documents...</span>
          <kbd className="hidden lg:inline-flex h-5 select-none items-center gap-1 rounded border bg-white px-1.5 font-mono text-[10px] text-neutral-400">
            <span className="text-xs">⌘</span>K
          </kbd>
        </div>

        {/* Action Widgets */}
        <div id="header-action-panel" className="flex items-center gap-2 md:gap-4 flex-shrink-0">
          
          {/* Mobile Search Button */}
          <button 
            onClick={onOpenSearch}
            className="flex md:hidden w-9 h-9 items-center justify-center border border-neutral-350 rounded-lg bg-neutral-50 hover:bg-neutral-150 transition-colors"
            title="Search"
          >
            <Search className="w-4 h-4 text-neutral-700" />
          </button>

          {/* Quick Actions Dropdown */}
          <div className="relative group">
            <button 
              id="btn-quick-create"
              className="hidden lg:flex items-center gap-1 bg-primary-700 text-white rounded-lg h-10 px-4 hover:bg-primary-500 font-semibold text-xs tracking-wider transition-colors shadow-sm"
              onClick={() => setActiveRoute("/ekyc")}
            >
              <Plus className="w-4 h-4" />
              QUICK CREATE
            </button>
          </div>

          {/* Notification Bell */}
          <button 
            id="btn-notifications-bell"
            onClick={() => setNotificationsOpen(true)}
            className="w-9 h-9 flex items-center justify-center border border-neutral-300 rounded-lg hover:bg-neutral-100 relative transition-colors"
          >
            <Bell className="w-4.5 h-4.5 text-neutral-700 animate-hover" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-danger-700 text-[9px] font-bold text-white flex items-center justify-center animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {/* User Profile dropdown */}
          <div className="relative">
            <button 
              id="user-avatar-trigger"
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-1 md:gap-2 h-9 px-1 md:px-2 hover:bg-neutral-100 rounded-lg transition-colors border border-transparent hover:border-neutral-350"
            >
              <img 
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-7 h-7 rounded-full object-cover border border-primary-100 shadow-sm"
                referrerPolicy="no-referrer"
              />
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-xs font-bold text-neutral-900 leading-none">{currentUser.name}</span>
                <span className="text-[10px] text-neutral-500 mt-0.5 leading-none">{currentUser.role}</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
            </button>

            {profileDropdownOpen && (
              <div 
                id="user-profile-dropdown"
                className="absolute right-0 mt-2 w-72 bg-white rounded-lg border border-neutral-300 shadow-xl overflow-hidden z-50 text-sm animate-fade-in"
              >
                <div className="p-4 bg-primary-100 border-b border-primary-300 flex items-center gap-3">
                  <img src={currentUser.avatar} alt="Avatar" className="w-12 h-12 rounded-full border border-primary-500 object-cover" referrerPolicy="no-referrer" />
                  <div className="min-w-0">
                    <p className="font-bold text-neutral-900 leading-none truncate">{currentUser.name}</p>
                    <p className="text-xs text-neutral-700 truncate mt-1">{currentUser.email}</p>
                    <p className="text-[10px] font-bold text-primary-900 bg-white/60 px-1.5 py-0.5 rounded inline-block mt-1 font-mono tracking-wider">{currentUser.employeeId}</p>
                  </div>
                </div>

                {/* Simulate Persona/Role Swap so user can test various permission states */}
                <div className="p-2 border-b border-neutral-300 bg-neutral-50">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-700 px-3 mb-1.5 flex items-center gap-1">
                    <Sliders className="w-3.5 h-3.5 text-primary-700" />
                    Simulate Bank Persona
                  </p>
                  <div className="space-y-0.5">
                    {users.map(u => (
                      <button
                        key={u.id}
                        id={`btn-swap-to-${u.name.toLowerCase().replace(" ", "-")}`}
                        onClick={() => handleRoleSwap(u.id)}
                        className={`w-full flex items-center gap-2 px-3 py-1.5 rounded text-left transition-colors text-xs
                          ${u.id === currentUser.id 
                            ? "bg-primary-700 text-white font-semibold" 
                            : "text-neutral-700 hover:bg-neutral-200"
                          }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${u.active ? "bg-success-700" : "bg-neutral-300"}`} />
                        <span className="flex-1 truncate">{u.name} ({u.role})</span>
                        {u.id === currentUser.id && <Check className="w-3.5 h-3.5 text-white" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-2">
                  <button 
                    onClick={() => { setActiveRoute("/dashboard"); setProfileDropdownOpen(false); }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded text-neutral-700 hover:bg-neutral-100 text-left text-xs"
                  >
                    <User className="w-4 h-4 text-neutral-500" />
                    <span>My Workspace Overview</span>
                  </button>
                  <button 
                    onClick={() => { setActiveRoute("/admin"); setProfileDropdownOpen(false); }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded text-neutral-700 hover:bg-neutral-100 text-left text-xs"
                  >
                    <Settings className="w-4 h-4 text-neutral-500" />
                    <span>Branding & System Configuration</span>
                  </button>
                </div>

                <div className="p-2 bg-neutral-50 border-t border-neutral-300">
                  <button 
                    onClick={() => {
                      showToast("Session Out", "You have simulated sign out. Click avatar to select a persona.", "info");
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded text-danger-700 hover:bg-danger-100 text-left text-xs font-semibold"
                  >
                    <LogOut className="w-4 h-4 text-danger-700" />
                    <span>Secure Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Global Background Touch Dismisser for Profile Dropdown */}
      {profileDropdownOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setProfileDropdownOpen(false)} />
      )}

      {/* SHELL-04 Notification Panel (Slide-over from Right) */}
      {notificationsOpen && (
        <div id="notification-panel-slideover" className="fixed inset-0 z-50 overflow-hidden flex animate-fade-in">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity" onClick={() => setNotificationsOpen(false)} />

          <div className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
            <div className="w-screen max-w-[420px] bg-white shadow-2xl flex flex-col h-full transform transition-transform duration-200">
              
              {/* Header */}
              <div className="p-4 border-b border-neutral-300 flex items-center justify-between bg-primary-100">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-primary-900" />
                  <h3 className="text-sm font-bold text-primary-900 tracking-tight">Notifications</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={handleMarkAllRead}
                    className="text-xs text-primary-700 font-semibold hover:underline"
                  >
                    Mark all read
                  </button>
                  <button 
                    onClick={() => setNotificationsOpen(false)}
                    className="p-1.5 rounded-full hover:bg-neutral-200 text-neutral-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tab Strip (sticky) */}
              <div className="flex border-b border-neutral-300 bg-neutral-50 text-xs text-neutral-500 font-semibold">
                {(["All", "Action", "Updates", "System"] as const).map(tab => {
                  const isActive = activeNotificationTab === tab;
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveNotificationTab(tab)}
                      className={`flex-1 py-3 text-center border-b-2 transition-all
                        ${isActive 
                          ? "border-primary-700 text-primary-800 font-bold bg-white" 
                          : "border-transparent hover:text-neutral-800"
                        }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              {/* List */}
              <div className="flex-1 overflow-y-auto divide-y divide-neutral-200">
                {filteredNotifications.length === 0 ? (
                  <div className="p-12 text-center text-neutral-500">
                    <p className="font-semibold text-xs">All clear!</p>
                    <p className="text-[11px] text-neutral-400 mt-1">No notifications found in this tab.</p>
                  </div>
                ) : (
                  filteredNotifications.map(item => (
                    <div 
                      key={item.id} 
                      className={`p-4 flex gap-3 transition-colors relative hover:bg-neutral-50
                        ${item.unread ? "bg-primary-100/40" : ""}`}
                    >
                      {/* Unread indicator */}
                      {item.unread && (
                        <div className="absolute top-4 left-2 w-2 h-2 rounded-full bg-primary-700 animate-pulse" />
                      )}

                      <div className="mt-1 flex-shrink-0">
                        {getNotificationIcon(item.type)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className={`text-xs ${item.unread ? "font-bold text-neutral-900" : "font-medium text-neutral-700"}`}>
                            {item.title}
                          </p>
                          <span className="text-[10px] text-neutral-500 whitespace-nowrap">{item.time}</span>
                        </div>
                        <p className="text-[11px] text-neutral-500 mt-1 leading-relaxed">
                          {item.description}
                        </p>

                        {/* Linked entity link */}
                        {item.linkedEntityId && (
                          <div className="mt-2.5">
                            <span 
                              onClick={() => {
                                setNotificationsOpen(false);
                                if (item.linkedEntityId?.startsWith("AC-")) {
                                  setActiveRoute("/customers");
                                } else {
                                  setActiveRoute("/eloan");
                                }
                              }}
                              className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-white border border-neutral-300 text-[10px] text-primary-800 hover:bg-neutral-100 cursor-pointer font-semibold font-mono"
                            >
                              <FolderLock className="w-3.5 h-3.5" />
                              Entity: {item.linkedEntityId}
                            </span>
                          </div>
                        )}

                        {/* Action buttons if actionable */}
                        {item.isActionable && (
                          <div className="mt-2.5 flex items-center gap-2">
                            <button 
                              onClick={() => {
                                showToast("Resolution Applied", "The discrepancy was corrected.", "success");
                                setNotifications(prev => prev.map(n => n.id === item.id ? { ...n, unread: false } : n));
                              }}
                              className="px-2.5 py-1 rounded bg-primary-700 hover:bg-primary-500 text-white font-semibold text-[10px]"
                            >
                              Resolve
                            </button>
                            <button 
                              onClick={() => clearNotification(item.id)}
                              className="px-2.5 py-1 rounded bg-neutral-200 hover:bg-neutral-300 text-neutral-700 font-semibold text-[10px]"
                            >
                              Dismiss
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Item menu */}
                      <button 
                        onClick={() => clearNotification(item.id)}
                        className="text-neutral-500 hover:text-danger-700 self-start p-1 rounded hover:bg-neutral-200"
                        title="Delete notification"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Sticky Footer */}
              <div className="p-3 border-t border-neutral-300 text-center bg-neutral-100">
                <button 
                  onClick={() => { setNotificationsOpen(false); setActiveRoute("/dashboard"); }}
                  className="text-xs text-primary-700 font-bold hover:underline"
                >
                  View all notifications in Center
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
};
