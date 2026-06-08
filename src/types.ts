export type UserRole = "Bank Admin" | "CRM Manager" | "Auditor" | "Compliance Officer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  branch?: string;
  department?: string;
  employeeId: string;
  active: boolean;
  mfaEnrolled: boolean;
  authorityLimit?: number; // In BDT
}

export type KYCStatus = "Complete" | "In Progress" | "Pending Review" | "Rejected" | "Expired" | "Draft";
export type RiskRating = "Low" | "Medium" | "High" | "Not Assessed";
export type EntityType = "Individual" | "Sole Proprietorship" | "Partnership" | "Private Ltd Company" | "Public Ltd Company" | "NGO/Trust" | "Government Entity";
export type CMSMECluster = "Cottage" | "Micro" | "Small (Mfg)" | "Small (Service/Trading)" | "Medium (Mfg)" | "Medium (Service/Trading)" | "Women Entrepreneur";

export interface Customer {
  id: string; // Format: AC-2026-XXXX
  name: string;
  banglaName?: string;
  nidNumber?: string;
  rjscNumber?: string;
  mobile: string;
  email: string;
  entityType: EntityType;
  kycStatus: KYCStatus;
  riskRating: RiskRating;
  assignedRM: string; // RM User name
  branch: string;
  createdDate: string;
  lastUpdated: string;
  avatar: string;
  gender?: string;
  dob?: string;
  fatherName?: string;
  motherName?: string;
  address?: string;
  issueDate?: string;
  cmsmeCluster?: CMSMECluster;
  totalExposure: number; // in BDT
  activeFacilitiesCount: number;
}

export type LoanStage = "Submitted" | "Doc Review" | "Credit Analysis" | "Approval" | "Disbursed" | "Declined" | "Pending Customer Response";
export type LoanType = "WC" | "Term" | "Trade" | "Consumer" | "Agri" | "Sustainable";

export interface LoanApplication {
  id: string; // LN-2026-XXXX
  customerId: string;
  customerName: string;
  loanType: LoanType;
  specificProduct: string;
  amount: number; // in BDT (e.g. 25,000,000 for 2.5 Crore)
  status: LoanStage;
  crgGrade: string; // e.g. "SUP", "GD", "ACCPT", "MG", "SM", "SS", "DF", "BL"
  daysPending: number;
  assignedTo: string;
  createdDate: string;
  lastUpdated: string;
  purpose: string;
  tenureMonths: number;
  interestRate: number;
  aiFlag: "green" | "amber" | "red";
  aiFlagReason?: string;
  hasSlaBreach: boolean;
  isSustainable: boolean;
  isWomenEntrepreneur: boolean;
  esddRating?: "Low" | "Medium" | "High";
  
  // Conflicting fields for dual input attribution demo
  formFields: {
    businessAddress: { bankValue: string; customerValue: string; attribution: "bank" | "customer" | "ai" | "system"; locked: boolean; lastEdited?: string };
    annualRevenue: { bankValue: number; customerValue: number; attribution: "bank" | "customer" | "ai" | "system"; locked: boolean; lastEdited?: string };
    paidUpCapital: { bankValue: number; customerValue: number; attribution: "bank" | "customer" | "ai" | "system"; locked: boolean; lastEdited?: string };
    tradeLicenseNo: { bankValue: string; customerValue: string; attribution: "bank" | "customer" | "ai" | "system"; locked: boolean; lastEdited?: string };
  };
}

export interface DocumentItem {
  id: string; // DOC-XXXX
  name: string;
  type: string; // e.g. "NID", "Trade License", "TIN Certificate", "Bank Statement"
  uploadedBy: string;
  uploadDate: string;
  fileSize: string;
  aiStatus: "Passed" | "Warning" | "Failed" | "Pending";
  agentStatus: "Approved" | "Rejected" | "Pending" | "Request Re-upload";
  module: "eKYC" | "eLoan" | "eFinancials";
  linkedEntityId: string; // customerId or loanId
  ocrTextSample?: string;
  aiAnalysisIssues?: {
    formatCheck: boolean;
    ocrQuality: boolean;
    consistencyCheck: boolean;
    completeness: boolean;
    validity: boolean;
  };
}

export interface FinancialStatement {
  id: string; // FIN-2026-XXXX
  customerId: string;
  customerName: string;
  financialYear: string; // e.g. "FY 2024-25"
  sector: string; // e.g. "Textile", "Pharmaceuticals", "Food & Beverage", "Steel", "Jute", "ICT"
  status: "Submitted" | "Under Review" | "Approved" | "Flagged";
  lastUpdated: string;
  linkedLoanId?: string;
  
  // Raw financials
  balanceSheet: {
    cash: number;
    accountsReceivable: number;
    inventory: number;
    fixedAssets: number;
    otherAssets: number;
    shortTermLiabilities: number;
    longTermLiabilities: number;
    equity: number;
  };
  incomeStatement: {
    revenue: number;
    cogs: number;
    grossProfit: number;
    opEx: number;
    ebit: number;
    interest: number;
    tax: number;
    netProfit: number;
  };
  cashFlow: {
    operations: number;
    investing: number;
    financing: number;
    netCashFlow: number;
  };
  
  // Compiled metrics & scorecards
  ratios: {
    currentRatio: number; // Current Assets / Short-term liabilities
    debtToEquity: number; // Liabilities / Equity
    dscr: number; // (Net Operating income or EBIT?) / annual debt service
  };
  crgScore: number; // 0-100
  crgGrade: string; // SUP / GD / ACCPT etc.
}

export interface AuditLog {
  id: string; // LOG-2026-XXXX
  timestamp: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  entityType: "Customer" | "Loan" | "Financials" | "Configuration" | "User" | "System";
  entityId: string;
  entityName: string;
  ipAddress: string;
  deviceInfo: string;
  sessionId: string;
  result: "Success" | "Failure" | "Blocked";
  context?: string;
  changes?: { field: string; before: string; after: string }[];
}

export interface CommunicationMessage {
  id: string;
  timestamp: string;
  senderName: string;
  senderRole: string;
  avatar: string;
  message: string;
  tag: "Inbound" | "Outbound" | "Internal";
}

export interface ReportItem {
  id: string;
  reportType: string;
  title: string;
  periodCovered: string;
  generatedBy: string;
  generatedDate: string;
  format: "PDF" | "Excel" | "JSON";
  size: string;
  status: "Draft" | "Generated" | "Distributed" | "Submitted";
  recipientsCount: number;
}
