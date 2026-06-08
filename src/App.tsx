import React from "react";
import { AppProvider, useApp } from "./store";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { GlobalSearchOverlay } from "./components/GlobalSearchOverlay";
import { DashboardView } from "./components/DashboardView";
import { KYCModule } from "./components/KYCModule";
import { LoanModule } from "./components/LoanModule";
import { FinancialsModule } from "./components/FinancialsModule";
import { CrossModuleViews } from "./components/CrossModuleViews";
import { AdminConsole } from "./components/AdminConsole";
import { Toast } from "./components/Toast";

const AppContent: React.FC = () => {
  const { activeRoute, sidebarCollapsed } = useApp();
  const [searchOpen, setSearchOpen] = React.useState(false);

  const renderActiveView = () => {
    switch (activeRoute) {
      case "/":
      case "/dashboard":
        return <DashboardView />;
      case "/ekyc":
        return <KYCModule />;
      case "/eloan":
        return <LoanModule />;
      case "/efinancials":
        return <FinancialsModule />;
      case "/customers":
      case "/documents":
      case "/audit":
      case "/reports":
        return <CrossModuleViews />;
      case "/settings":
        return <AdminConsole />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex min-h-screen bg-neutral-100 font-sans text-xs select-none">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Panel */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300
        ${sidebarCollapsed ? "pl-[72px]" : "pl-[72px] md:pl-[260px]"}`}
      >
        {/* Global Toolbar Header */}
        <Header onOpenSearch={() => setSearchOpen(true)} />

        {/* Dynamic View Panel */}
        <main className="flex-1 overflow-y-auto pt-16 pb-12">
          {renderActiveView()}
        </main>
      </div>

      {/* Full-bleed modal overlays */}
      {searchOpen && (
        <GlobalSearchOverlay onClose={() => setSearchOpen(false)} />
      )}

      {/* Global persistent toast notifications */}
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
