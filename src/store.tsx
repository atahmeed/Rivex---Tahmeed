import React, { createContext, useContext, useState, useEffect } from "react";
import { User, Customer, LoanApplication, DocumentItem, FinancialStatement, AuditLog, CommunicationMessage, ReportItem } from "./types";
import { initialUsers, initialCustomers, initialLoans, initialDocuments, initialStatements, initialAuditLogs, initialMessages, initialReports } from "./data";

export interface NotificationItem {
  id: string;
  type: "info" | "success" | "warning" | "error";
  title: string;
  description: string;
  time: string;
  unread: boolean;
  linkedEntityId?: string;
  isActionable?: boolean;
}

interface AppContextType {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
  loans: LoanApplication[];
  setLoans: React.Dispatch<React.SetStateAction<LoanApplication[]>>;
  documents: DocumentItem[];
  setDocuments: React.Dispatch<React.SetStateAction<DocumentItem[]>>;
  statements: FinancialStatement[];
  setStatements: React.Dispatch<React.SetStateAction<FinancialStatement[]>>;
  auditLogs: AuditLog[];
  setAuditLogs: React.Dispatch<React.SetStateAction<AuditLog[]>>;
  messages: CommunicationMessage[];
  setMessages: React.Dispatch<React.SetStateAction<CommunicationMessage[]>>;
  reports: ReportItem[];
  setReports: React.Dispatch<React.SetStateAction<ReportItem[]>>;
  
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  
  // Navigation
  activeRoute: string; // e.g. "/dashboard", "/ekyc", "/eloan", "/efinancials", "/documents", "/admin", "/audit", "/customers", "/reports", "/approvals"
  setActiveRoute: (route: string) => void;
  
  // Active selected item for details view
  selectedCustomerId: string | null;
  setSelectedCustomerId: (id: string | null) => void;
  selectedLoanId: string | null;
  setSelectedLoanId: (id: string | null) => void;
  selectedStatementId: string | null;
  setSelectedStatementId: (id: string | null) => void;
  selectedDocId: string | null; // For AI review panel
  setSelectedDocId: (id: string | null) => void;
  
  // Custom states
  language: "EN" | "BN";
  setLanguage: (lang: "EN" | "BN") => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  
  // Helper to add audit log dynamically
  addAudit: (action: string, entityType: "Customer" | "Loan" | "Financials" | "Configuration" | "User" | "System", entityId: string, entityName: string, context: string, changes?: { field: string; before: string; after: string }[]) => void;
  
  // Toast system
  showToast: (title: string, desc: string, type: "success" | "warning" | "error" | "info") => void;
  toast: { title: string; desc: string; type: "success" | "warning" | "error" | "info"; visible: boolean } | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(initialUsers[0]); // Rafiq Ahmed (CRM Manager)
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [loans, setLoans] = useState<LoanApplication[]>(initialLoans);
  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments);
  const [statements, setStatements] = useState<FinancialStatement[]>(initialStatements);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);
  const [messages, setMessages] = useState<CommunicationMessage[]>(initialMessages);
  const [reports, setReports] = useState<ReportItem[]>(initialReports);
  
  const [activeRoute, setActiveRoute] = useState<string>("/dashboard");
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [selectedLoanId, setSelectedLoanId] = useState<string | null>(null);
  const [selectedStatementId, setSelectedStatementId] = useState<string | null>(null);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  
  const [language, setLanguage] = useState<"EN" | "BN">("EN");
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  
  const [toast, setToast] = useState<{ title: string; desc: string; type: "success" | "warning" | "error" | "info"; visible: boolean } | null>(null);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "NOT-001",
      type: "warning",
      title: "SLA Gap Approaching",
      description: "Application LN-2026-8802 (Baraka Rice) has been pending for 8 days in Credit Analysis.",
      time: "2 hours ago",
      unread: true,
      linkedEntityId: "LN-2026-8802"
    },
    {
      id: "NOT-002",
      type: "success",
      title: "eKYC Validation Approved",
      description: "NID of Apex Footwear (AC-2026-0911) passed security checking seamlessly.",
      time: "1 day ago",
      unread: true,
      linkedEntityId: "AC-2026-0911"
    },
    {
      id: "NOT-003",
      type: "error",
      title: "Document Conflict Detected",
      description: "AI cross-check found name discrepancies in Trade License vs NID for Desh Garments.",
      time: "3 hours ago",
      unread: true,
      linkedEntityId: "LN-2026-0145",
      isActionable: true
    },
    {
      id: "NOT-004",
      type: "info",
      title: "System Update",
      description: "Bangladesh Bank CMSME scoring matrix thresholds revised for FY 2026-27.",
      time: "3 days ago",
      unread: false
    }
  ]);

  // Load sidebar preferences
  useEffect(() => {
    const saved = localStorage.getItem("rivex_sidebar_collapsed");
    if (saved) {
      setSidebarCollapsed(saved === "true");
    }
  }, []);

  const handleSidebarCollapse = (collapsed: boolean) => {
    setSidebarCollapsed(collapsed);
    localStorage.setItem("rivex_sidebar_collapsed", String(collapsed));
  };

  const showToast = (title: string, desc: string, type: "success" | "warning" | "error" | "info") => {
    setToast({ title, desc, type, visible: true });
    setTimeout(() => {
      setToast(prev => prev ? { ...prev, visible: false } : null);
    }, 5000);
  };

  const addAudit = (
    action: string,
    entityType: "Customer" | "Loan" | "Financials" | "Configuration" | "User" | "System",
    entityId: string,
    entityName: string,
    context: string,
    changes?: { field: string; before: string; after: string }[]
  ) => {
    const newLog: AuditLog = {
      id: `LOG-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toLocaleString("en-US", { hour12: true, hour: "numeric", minute: "numeric", year: "numeric", month: "short", day: "numeric" }),
      actorName: currentUser.name,
      actorRole: currentUser.role,
      action,
      entityType,
      entityId,
      entityName,
      ipAddress: "192.168.1.144",
      deviceInfo: "Chrome 125, MacOS 14.5",
      sessionId: "SESS-" + Math.floor(100000 + Math.random() * 900000),
      result: "Success",
      context,
      changes
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users,
        setUsers,
        customers,
        setCustomers,
        loans,
        setLoans,
        documents,
        setDocuments,
        statements,
        setStatements,
        auditLogs,
        setAuditLogs,
        messages,
        setMessages,
        reports,
        setReports,
        notifications,
        setNotifications,
        
        activeRoute,
        setActiveRoute: (route) => {
          setActiveRoute(route);
          // Auto clear context when switching core routes
          if (!route.startsWith("/ekyc/")) setSelectedCustomerId(null);
          if (!route.startsWith("/eloan/")) setSelectedLoanId(null);
          if (!route.startsWith("/efinancials/")) setSelectedStatementId(null);
        },
        
        selectedCustomerId,
        setSelectedCustomerId,
        selectedLoanId,
        setSelectedLoanId,
        selectedStatementId,
        setSelectedStatementId,
        selectedDocId,
        setSelectedDocId,
        
        language,
        setLanguage,
        sidebarCollapsed,
        setSidebarCollapsed: handleSidebarCollapse,
        addAudit,
        showToast,
        toast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
