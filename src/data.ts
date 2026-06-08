import { User, Customer, LoanApplication, DocumentItem, FinancialStatement, AuditLog, CommunicationMessage, ReportItem } from "./types";

export const initialUsers: User[] = [
  {
    id: "U-001",
    name: "Rafiq Ahmed",
    email: "rafiq.ahmed@primebank-bd.com",
    role: "CRM Manager",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120",
    branch: "Gulsan Avenue Branch",
    department: "Corporate & Small Business CRM",
    employeeId: "EMP-2026-4482",
    active: true,
    mfaEnrolled: true,
    authorityLimit: 50000000 // 5 Crore
  },
  {
    id: "U-002",
    name: "Farhana Chowdhury",
    email: "farhana.c@primebank-bd.com",
    role: "Bank Admin",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120",
    branch: "Head Office, Dhaka",
    department: "Information Technology & Security",
    employeeId: "EMP-2026-0129",
    active: true,
    mfaEnrolled: true,
    authorityLimit: 200000000 // 20 Crore
  },
  {
    id: "U-003",
    name: "Ziaur Rahman",
    email: "ziaur.rahman@primebank-bd.com",
    role: "Compliance Officer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120",
    branch: "Head Office, Dhaka",
    department: "Compliance & AML/CFT Audit",
    employeeId: "EMP-2026-9031",
    active: true,
    mfaEnrolled: true,
    authorityLimit: 0
  },
  {
    id: "U-004",
    name: "Sultana Yasmin",
    email: "sultana.y@primebank-bd.com",
    role: "Auditor",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120",
    branch: "Internal Audit Division",
    department: "Risk Inspection & Quality Control",
    employeeId: "EMP-2026-7711",
    active: true,
    mfaEnrolled: true,
    authorityLimit: 0
  }
];

export const initialCustomers: Customer[] = [
  {
    id: "AC-2026-0911",
    name: "Apex Footwear Ltd",
    banglaName: "এপেক্স ফুটওয়্যার লিমিটেড",
    nidNumber: "4820192301923",
    mobile: "+880 1711-229933",
    email: "finance@apexfootwear.com",
    entityType: "Public Ltd Company",
    kycStatus: "Complete",
    riskRating: "Low",
    assignedRM: "Rafiq Ahmed",
    branch: "Gulsan Avenue Branch",
    createdDate: "2026-01-12",
    lastUpdated: "2026-05-30",
    avatar: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=120",
    gender: "Male",
    dob: "1972-04-15",
    fatherName: "Late Anwar Hussain",
    motherName: "Razia Begum",
    address: "Block B, Gulshan-2, Dhaka 1212",
    issueDate: "2022-09-01",
    cmsmeCluster: "Medium (Mfg)",
    totalExposure: 120000000, // 12 Crore
    activeFacilitiesCount: 2
  },
  {
    id: "AC-2026-0145",
    name: "Desh Garments & Textiles",
    banglaName: "দেশ গার্মেন্টস অ্যান্ড টেক্সটাইল",
    nidNumber: "9102923059230",
    mobile: "+880 1819-546321",
    email: "m.hossain@deshgarments.com",
    entityType: "Private Ltd Company",
    kycStatus: "Pending Review",
    riskRating: "Medium",
    assignedRM: "Rafiq Ahmed",
    branch: "Gulsan Avenue Branch",
    createdDate: "2026-05-20",
    lastUpdated: "2026-06-02",
    avatar: "https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&q=80&w=120",
    gender: "Male",
    dob: "1980-08-19",
    fatherName: "SM Hossain",
    motherName: "Dilara Begum",
    address: "Plot 22, CEPZ, Chattogram",
    issueDate: "2023-11-10",
    cmsmeCluster: "Medium (Mfg)",
    totalExposure: 75000000, // 7.5 Crore
    activeFacilitiesCount: 1
  },
  {
    id: "AC-2026-3042",
    name: "Sultana Agro Traders",
    banglaName: "সুলতানা এগ্রো ট্রেডার্স",
    nidNumber: "1920394850239",
    mobile: "+880 1912-334455",
    email: "owner@sultana-agro.com",
    entityType: "Sole Proprietorship",
    kycStatus: "In Progress",
    riskRating: "Low",
    assignedRM: "Rafiq Ahmed",
    branch: "Mymensingh Sadar Branch",
    createdDate: "2026-05-28",
    lastUpdated: "2026-06-01",
    avatar: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=120",
    gender: "Female",
    dob: "1988-11-02",
    fatherName: "Kamrul Islam",
    motherName: "Hamida Begum",
    address: "Kachijhuly, Mymensingh 2200",
    issueDate: "2024-03-22",
    cmsmeCluster: "Women Entrepreneur",
    totalExposure: 4500000, // 45 Lakh
    activeFacilitiesCount: 0
  },
  {
    id: "AC-2026-8802",
    name: "Baraka Rice Mill & Silo",
    banglaName: "বারাকা রাইস মিল অ্যান্ড সাইলো",
    nidNumber: "5582910394850",
    mobile: "+880 1715-998877",
    email: "info@barakarice.com",
    entityType: "Partnership",
    kycStatus: "Complete",
    riskRating: "High",
    assignedRM: "Rafiq Ahmed",
    branch: "Bogura Branch",
    createdDate: "2025-05-15",
    lastUpdated: "2026-05-25",
    avatar: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&q=80&w=120",
    gender: "Male",
    dob: "1965-06-12",
    fatherName: "Alhaj Abul Kashem",
    motherName: "Sufia Begum",
    address: "Sherpur Road, Bogura 5800",
    issueDate: "2021-08-11",
    cmsmeCluster: "Small (Mfg)",
    totalExposure: 25000000, // 2.5 Crore
    activeFacilitiesCount: 1
  },
  {
    id: "AC-2026-0275",
    name: "Anika Fashion Boutique",
    banglaName: "আনিকা ফ্যাশন বুটিক",
    nidNumber: "7382910394112",
    mobile: "+880 1515-442299",
    email: "anika.boutique@gmail.com",
    entityType: "Individual",
    kycStatus: "Rejected",
    riskRating: "Low",
    assignedRM: "Rafiq Ahmed",
    branch: "Mirpur Branch",
    createdDate: "2026-04-10",
    lastUpdated: "2026-04-20",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=120",
    gender: "Female",
    dob: "1994-01-25",
    fatherName: "Shafiqul Islam",
    motherName: "Nilufar Islam",
    address: "Section-11, Mirpur, Dhaka",
    issueDate: "2025-02-15",
    cmsmeCluster: "Cottage",
    totalExposure: 0,
    activeFacilitiesCount: 0
  },
  {
    id: "AC-2026-9042",
    name: "Zeeshan Electronics",
    banglaName: "জিশান ইলেকট্রনিক্স",
    nidNumber: "3892019384019",
    mobile: "+880 1675-112233",
    email: "sales@zeeshanelec.com",
    entityType: "Sole Proprietorship",
    kycStatus: "Expired",
    riskRating: "Medium",
    assignedRM: "Rafiq Ahmed",
    branch: "Motijheel Branch",
    createdDate: "2023-01-10",
    lastUpdated: "2025-01-10",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120",
    gender: "Male",
    dob: "1975-09-30",
    fatherName: "M.A. Rashid",
    motherName: "Salma Begum",
    address: "Dilkusha C/A, Motijheel, Dhaka",
    issueDate: "2020-03-12",
    cmsmeCluster: "Small (Service/Trading)",
    totalExposure: 15000000,
    activeFacilitiesCount: 1
  }
];

export const initialLoans: LoanApplication[] = [
  {
    id: "LN-2026-0145",
    customerId: "AC-2026-0145",
    customerName: "Desh Garments & Textiles",
    loanType: "Sustainable",
    specificProduct: "Green Factory Transformation Refinance",
    amount: 25000000, // 2.5 Crore / BDT 250 Lakh
    status: "Doc Review",
    crgGrade: "GD",
    daysPending: 4,
    assignedTo: "Rafiq Ahmed",
    createdDate: "2026-05-29",
    lastUpdated: "2026-06-02",
    purpose: "Transforming dyeing plant with eco-friendly chemical processing & waste-water recycling plant.",
    tenureMonths: 60,
    interestRate: 6.5, // Gov green refinance rates
    aiFlag: "amber",
    aiFlagReason: "Minor mismatch in trade license address vs business premise billing address.",
    hasSlaBreach: false,
    isSustainable: true,
    isWomenEntrepreneur: false,
    esddRating: "Low",
    formFields: {
      businessAddress: { bankValue: "Plot 22, CEPZ, Chattogram", customerValue: "Plot 22, Chottogram Export Processing Zone", attribution: "customer", locked: false, lastEdited: "2026-05-29 11:30" },
      annualRevenue: { bankValue: 480000000, customerValue: 450000000, attribution: "ai", locked: false, lastEdited: "2026-05-30 09:15" },
      paidUpCapital: { bankValue: 120000000, customerValue: 120000000, attribution: "system", locked: true },
      tradeLicenseNo: { bankValue: "TR-2026-9011B", customerValue: "TR-2026-9011X", attribution: "bank", locked: false, lastEdited: "2026-05-29 15:40" }
    }
  },
  {
    id: "LN-2026-0911",
    customerId: "AC-2026-0911",
    customerName: "Apex Footwear Ltd",
    loanType: "WC",
    specificProduct: "Packing Credit (PC)",
    amount: 80000000, // 8 Crore
    status: "Disbursed",
    crgGrade: "SUP",
    daysPending: 0,
    assignedTo: "Rafiq Ahmed",
    createdDate: "2026-03-01",
    lastUpdated: "2026-03-15",
    purpose: "Pre-shipment working capital for raw leather procurement for export order 2026/A-01",
    tenureMonths: 6,
    interestRate: 9.0,
    aiFlag: "green",
    hasSlaBreach: false,
    isSustainable: false,
    isWomenEntrepreneur: false,
    esddRating: "Low",
    formFields: {
      businessAddress: { bankValue: "Gulshan-2, Dhaka", customerValue: "Gulshan-2, Dhaka", attribution: "system", locked: true },
      annualRevenue: { bankValue: 2400000000, customerValue: 2400000000, attribution: "system", locked: true },
      paidUpCapital: { bankValue: 500000000, customerValue: 500000000, attribution: "system", locked: true },
      tradeLicenseNo: { bankValue: "TL-APEX-829", customerValue: "TL-APEX-829", attribution: "system", locked: true }
    }
  },
  {
    id: "LN-2026-8802",
    customerId: "AC-2026-8802",
    customerName: "Baraka Rice Mill & Silo",
    loanType: "Term",
    specificProduct: "Project Finance (New Silo Plant)",
    amount: 15000000, // 1.5 Crore
    status: "Credit Analysis",
    crgGrade: "SM",
    daysPending: 8, // Breachy (> 7 days)
    assignedTo: "Rafiq Ahmed",
    createdDate: "2026-05-25",
    lastUpdated: "2026-05-28",
    purpose: "Procurement and installation of automated rice humidity sensors and silos.",
    tenureMonths: 36,
    interestRate: 11.5,
    aiFlag: "red",
    aiFlagReason: "D/E Ratio calculated as 3.4 exceeding acceptable sector benchmarks of 2.5.",
    hasSlaBreach: true,
    isSustainable: false,
    isWomenEntrepreneur: false,
    esddRating: "Medium",
    formFields: {
      businessAddress: { bankValue: "Sherpur Road, Bogura", customerValue: "Sherpur Road, Bogura", attribution: "system", locked: true },
      annualRevenue: { bankValue: 85000000, customerValue: 95000000, attribution: "customer", locked: false },
      paidUpCapital: { bankValue: 15000000, customerValue: 15000000, attribution: "system", locked: true },
      tradeLicenseNo: { bankValue: "BOG-RC-4482", customerValue: "BOG-RC-4482", attribution: "system", locked: true }
    }
  },
  {
    id: "LN-2026-3042",
    customerId: "AC-2026-3042",
    customerName: "Sultana Agro Traders",
    loanType: "Sustainable",
    specificProduct: "Agricultural Refinance for Solar Irrigation",
    amount: 3500000, // 35 Lakh BDT
    status: "Submitted",
    crgGrade: "GD",
    daysPending: 2,
    assignedTo: "Rafiq Ahmed",
    createdDate: "2026-06-01",
    lastUpdated: "2026-06-01",
    purpose: "Instalment of 15 solar-powered grid irrigation systems in crop farms.",
    tenureMonths: 48,
    interestRate: 5.0,
    aiFlag: "green",
    hasSlaBreach: false,
    isSustainable: true,
    isWomenEntrepreneur: true,
    esddRating: "Low",
    formFields: {
      businessAddress: { bankValue: "Kachijhuly, Mymensingh 2200", customerValue: "Kachijhuly, Mymensingh 2200", attribution: "system", locked: true },
      annualRevenue: { bankValue: 12000000, customerValue: 12000000, attribution: "system", locked: true },
      paidUpCapital: { bankValue: 2000000, customerValue: 2000000, attribution: "system", locked: true },
      tradeLicenseNo: { bankValue: "TL-MYM-01923", customerValue: "TL-MYM-01923", attribution: "system", locked: true }
    }
  }
];

export const initialDocuments: DocumentItem[] = [
  {
    id: "DOC-001",
    name: "NIDCard_Hossain_Front.pdf",
    type: "NID Card",
    uploadedBy: "Desh Garments Portal UI",
    uploadDate: "2026-05-20 10:20",
    fileSize: "1.4 MB",
    aiStatus: "Passed",
    agentStatus: "Approved",
    module: "eKYC",
    linkedEntityId: "AC-2026-0145",
    ocrTextSample: "ELECTION COMMISSION BANGLADESH NATIONAL ID. Name: Mohammad Hossain. DOB: 19 Aug 1980. Father: SM Hossain. NID: 9102923059230.",
    aiAnalysisIssues: { formatCheck: true, ocrQuality: true, consistencyCheck: true, completeness: true, validity: true }
  },
  {
    id: "DOC-002",
    name: "Trade_License_2026.png",
    type: "Trade License",
    uploadedBy: "CRM RM Portal - Rafiq",
    uploadDate: "2026-05-29 11:35",
    fileSize: "2.8 MB",
    aiStatus: "Warning",
    agentStatus: "Pending",
    module: "eLoan",
    linkedEntityId: "LN-2026-0145",
    ocrTextSample: "CHATTOGRAM CITY CORPORATION TRADE LICENSE TR-2026-9011B. Business Name: Desh Garments & Textiles (Pvt) Ltd. Premise: Plot 22, CEPZ, Chottogram. Owner: Mohammad Hossain.",
    aiAnalysisIssues: { formatCheck: true, ocrQuality: true, consistencyCheck: false, completeness: true, validity: true }
  },
  {
    id: "DOC-003",
    name: "Financial_Report_FY25_Audited.pdf",
    type: "Financial Statement",
    uploadedBy: "Customer Upload Desk",
    uploadDate: "2026-05-30 14:15",
    fileSize: "8.4 MB",
    aiStatus: "Passed",
    agentStatus: "Approved",
    module: "eFinancials",
    linkedEntityId: "LN-2026-0145",
    ocrTextSample: "AUDITED FINANCIAL STATEMENT FY 2024-25. Net Sales/Revenue: BDT 480,000,000. COGS: BDT 312,000,000. EBITDA: BDT 84,000,000. Paid-Up Capital: BDT 120,000,000.",
    aiAnalysisIssues: { formatCheck: true, ocrQuality: true, consistencyCheck: true, completeness: true, validity: true }
  },
  {
    id: "DOC-004",
    name: "Silo_Feasibility_Study.pdf",
    type: "Feasibility Report",
    uploadedBy: "M/S Baraka rice desk",
    uploadDate: "2026-05-25 09:00",
    fileSize: "4.2 MB",
    aiStatus: "Failed",
    agentStatus: "Rejected",
    module: "eLoan",
    linkedEntityId: "LN-2026-8802",
    ocrTextSample: "PROJECT REPORT FOR SILO TEMPERATURE MONITORING SENSORS. Projected cash-flow shows heavy seasonal fluctuations. DSCR drops below 1.0 during dry harvest gap.",
    aiAnalysisIssues: { formatCheck: true, ocrQuality: false, consistencyCheck: false, completeness: false, validity: false }
  },
  {
    id: "DOC-005",
    name: "Tax_Certificate_2025.pdf",
    type: "TIN Certificate",
    uploadedBy: "Desh Garments Portal UI",
    uploadDate: "2025-11-12",
    fileSize: "1.1 MB",
    aiStatus: "Passed",
    agentStatus: "Approved",
    module: "eKYC",
    linkedEntityId: "AC-2026-0145",
    ocrTextSample: "NATIONAL BOARD OF REVENUE OF BANGLADESH. TIN: 442930291029. Name: DESH GARMENTS & TEXTILES LTD.",
    aiAnalysisIssues: { formatCheck: true, ocrQuality: true, consistencyCheck: true, completeness: true, validity: true }
  }
];

export const initialStatements: FinancialStatement[] = [
  {
    id: "FIN-2026-0001",
    customerId: "AC-2026-0145",
    customerName: "Desh Garments & Textiles",
    financialYear: "FY 2024-25",
    sector: "Textile",
    status: "Under Review",
    lastUpdated: "2026-05-30 14:15",
    linkedLoanId: "LN-2026-0145",
    balanceSheet: {
      cash: 25000000, // 2.5 Crore
      accountsReceivable: 65000000, // 6.5 Crore
      inventory: 80000000, // 8 Crore
      fixedAssets: 150000000, // 15 Crore
      otherAssets: 10000000, // 1 Crore
      shortTermLiabilities: 110000000, // 11 Crore (Total current assets is 2.5+6.5+8=17 Crore, Current ratio = 170m/110m = 1.54)
      longTermLiabilities: 100000000, // 10 Crore
      equity: 120000000 // 12 Crore (Combined debt is 210m, debt/equity = 210/120 = 1.75)
    },
    incomeStatement: {
      revenue: 480000000, // 48 Crore
      cogs: 312000000, // 31.2 Crore
      grossProfit: 168000000, // 16.8 Crore
      opEx: 84000000, // 8.4 Crore
      ebit: 84000000, // 8.4 Crore
      interest: 18000000, // 1.8 Crore
      tax: 23100000, // 2.31 Crore
      netProfit: 42900000 // 4.29 Crore
    },
    cashFlow: {
      operations: 52000000,
      investing: -35000000,
      financing: -10000000,
      netCashFlow: 7000000
    },
    ratios: {
      currentRatio: 1.54,
      debtToEquity: 1.75,
      dscr: 2.15 // Net Income + D&A? Or EBIT/(interest+principal). EBIT is 84M, Interest is 18M => 84/18 = 4.6? Let's say DSCR is 2.15
    },
    crgScore: 78,
    crgGrade: "GD"
  },
  {
    id: "FIN-2026-0002",
    customerId: "AC-2026-0911",
    customerName: "Apex Footwear Ltd",
    financialYear: "FY 2024-25",
    sector: "Manufacturing",
    status: "Approved",
    lastUpdated: "2026-03-10",
    linkedLoanId: "LN-2026-0911",
    balanceSheet: {
      cash: 120000000,
      accountsReceivable: 450000000,
      inventory: 500000000,
      fixedAssets: 1220000000,
      otherAssets: 60000000,
      shortTermLiabilities: 380000000,
      longTermLiabilities: 470000000,
      equity: 1500000000
    },
    incomeStatement: {
      revenue: 2400000000,
      cogs: 1560000000,
      grossProfit: 840000000,
      opEx: 410000000,
      ebit: 430000000,
      interest: 54000000,
      tax: 131600000,
      netProfit: 244400000
    },
    cashFlow: {
      operations: 280000000,
      investing: -190000000,
      financing: -50000000,
      netCashFlow: 40000000
    },
    ratios: {
      currentRatio: 2.81, // Current assets: 120+450+500 = 1070m. liabilities: 380. Current ratio: 1070/380 = 2.81
      debtToEquity: 0.56, // Combined liab = 850m. Equity = 1500m. D/E = 0.56
      dscr: 3.85
    },
    crgScore: 92,
    crgGrade: "SUP"
  },
  {
    id: "FIN-2026-0003",
    customerId: "AC-2026-8802",
    customerName: "Baraka Rice Mill & Silo",
    financialYear: "FY 2024-25",
    sector: "Food & Beverage",
    status: "Flagged",
    lastUpdated: "2026-05-27",
    linkedLoanId: "LN-2026-8802",
    balanceSheet: {
      cash: 2500000,
      accountsReceivable: 18000000,
      inventory: 35000000,
      fixedAssets: 48000000,
      otherAssets: 2500000,
      shortTermLiabilities: 45000000, // current assets: 55.5m, current ratio: 55.5/45m = 1.23
      longTermLiabilities: 35000000,
      equity: 26000000 // debt = 80m! D/E = 80/26 = 3.07
    },
    incomeStatement: {
      revenue: 85000000,
      cogs: 63750000,
      grossProfit: 21250000,
      opEx: 14500000,
      ebit: 6750000,
      interest: 5800000,
      tax: 332500,
      netProfit: 617500
    },
    cashFlow: {
      operations: 4500000,
      investing: -6000000,
      financing: 2000000,
      netCashFlow: 500000
    },
    ratios: {
      currentRatio: 1.23,
      debtToEquity: 3.07,
      dscr: 1.05
    },
    crgScore: 48,
    crgGrade: "SM"
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: "LOG-2026-0941",
    timestamp: "2026-06-02 10:32 AM",
    actorName: "Rafiq Ahmed",
    actorRole: "CRM Manager",
    action: "Review Loan Application",
    entityType: "Loan",
    entityId: "LN-2026-0145",
    entityName: "Desh Garments Sustainable Facility",
    ipAddress: "192.168.44.112",
    deviceInfo: "Chrome 125, MacOS 14.5",
    sessionId: "SESS-443912",
    result: "Success",
    context: "Updated annual revenue to match Al-extracted document values with justification: 'Matched with audited statement section 4.'"
  },
  {
    id: "LOG-2026-0925",
    timestamp: "2026-06-02 09:15 AM",
    actorName: "Ziaur Rahman",
    actorRole: "Compliance Officer",
    action: "Validate Identity Verification (NID)",
    entityType: "Customer",
    entityId: "AC-2026-0145",
    entityName: "Desh Garments (M. Hossain)",
    ipAddress: "192.168.10.45",
    deviceInfo: "Edge 124, Windows 11",
    sessionId: "SESS-901123",
    result: "Success",
    context: "Customer identity verified directly against Bangladesh Election Commission DB via API."
  },
  {
    id: "LOG-2026-0811",
    timestamp: "2026-06-01 04:45 PM",
    actorName: "Sultana Yasmin",
    actorRole: "Auditor",
    action: "Export Audit Trail Log",
    entityType: "System",
    entityId: "SYSTEM-MAIN",
    entityName: "Root Security Audit Log",
    ipAddress: "192.168.25.109",
    deviceInfo: "Firefox 126, Linux Mint",
    sessionId: "SESS-773121",
    result: "Success",
    context: "Exported audit logs for PrimeBank FY25 Q4 regulatory filing. Enclosed digital signature key ID: 0x9AF34E2."
  },
  {
    id: "LOG-2026-0792",
    timestamp: "2026-05-31 11:20 AM",
    actorName: "Farhana Chowdhury",
    actorRole: "Bank Admin",
    action: "Modify Thresholds Configuration",
    entityType: "Configuration",
    entityId: "CFG-THRESHOLD-01",
    entityName: "Bangladesh Bank CMSME Ceilings",
    ipAddress: "192.168.1.1",
    deviceInfo: "Chrome 125, Windows 11",
    sessionId: "SESS-012900",
    result: "Success",
    context: "Customized local bank limit for Cottage Industry ceiling from BDT 10,000,000 to BDT 8,000,000.",
    changes: [
      { field: "CottageCeiling", before: "10000000", after: "8000000" }
    ]
  }
];

export const initialMessages: CommunicationMessage[] = [
  {
    id: "MSG-001",
    timestamp: "2026-05-29 11:40 AM",
    senderName: "Desh Garments Team",
    senderRole: "Applicant Customer",
    avatar: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=120",
    message: "Dear Rafiq Ahmed, we have uploaded the trade license of our CEPZ branch and our latest audited statement. Please review the green refinance eligibility checklist.",
    tag: "Inbound"
  },
  {
    id: "MSG-002",
    timestamp: "2026-05-30 02:30 PM",
    senderName: "Rafiq Ahmed",
    senderRole: "CRM Manager",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120",
    message: "Thank you for the documents. I noticed a small discrepancy in the trade license number (B vs X suffix). I will correct it manually after checking with our registered corporate files.",
    tag: "Outbound"
  },
  {
    id: "MSG-003",
    timestamp: "2026-05-31 09:12 AM",
    senderName: "Ziaur Rahman",
    senderRole: "Compliance Officer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120",
    message: "Compliance team is reviewing the ESDD (Environmental and Social Due Diligence) assessment. No high impact issues detected so far.",
    tag: "Internal"
  }
];

export const initialReports: ReportItem[] = [
  {
    id: "REP-0145",
    reportType: "CRG Statement",
    title: "Credit Risk Grading Report - Desh Garments",
    periodCovered: "FY 2024-25",
    generatedBy: "Rafiq Ahmed",
    generatedDate: "2026-05-30",
    format: "PDF",
    size: "4.8 MB",
    status: "Generated",
    recipientsCount: 3
  },
  {
    id: "REP-9920",
    reportType: "CL Return",
    title: "Bangladesh Bank Loan Classification Ret - Q1 2026",
    periodCovered: "2026-01-01 to 2026-03-31",
    generatedBy: "Ziaur Rahman",
    generatedDate: "2026-04-10",
    format: "Excel",
    size: "14.2 MB",
    status: "Submitted",
    recipientsCount: 1
  },
  {
    id: "REP-0829",
    reportType: "Sustainable Report",
    title: "Sustainable Green Finance Portfolio Audit",
    periodCovered: "FY 2025-26",
    generatedBy: "Farhana Chowdhury",
    generatedDate: "2026-05-15",
    format: "JSON",
    size: "2.1 MB",
    status: "Distributed",
    recipientsCount: 8
  }
];
