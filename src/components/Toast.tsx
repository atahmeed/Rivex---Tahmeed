import React from "react";
import { useApp } from "../store";
import { CheckCircle, AlertTriangle, AlertCircle, Info, X } from "lucide-react";

export const Toast: React.FC = () => {
  const { toast, showToast } = useApp();

  if (!toast || !toast.visible) return null;

  const getToastStyles = () => {
    switch (toast.type) {
      case "success":
        return {
          bg: "bg-success-100 border-success-700",
          text: "text-success-700",
          icon: <CheckCircle className="w-5 h-5 text-success-700 flex-shrink-0" />,
        };
      case "warning":
        return {
          bg: "bg-warning-100 border-warning-700",
          text: "text-warning-700",
          icon: <AlertTriangle className="w-5 h-5 text-warning-700 flex-shrink-0" />,
        };
      case "error":
        return {
          bg: "bg-danger-100 border-danger-700",
          text: "text-danger-700",
          icon: <AlertCircle className="w-5 h-5 text-danger-700 flex-shrink-0" />,
        };
      case "info":
      default:
        return {
          bg: "bg-info-100 border-info-700",
          text: "text-info-700",
          icon: <Info className="w-5 h-5 text-info-700 flex-shrink-0" />,
        };
    }
  };

  const styles = getToastStyles();

  return (
    <div
      id="global-toast"
      className={`fixed bottom-5 right-5 z-50 flex items-start gap-3 max-w-sm p-4 rounded-lg border shadow-lg animate-fade-in transition-all duration-300 ${styles.bg}`}
    >
      {styles.icon}
      <div className="flex-1 min-w-0">
        <h4 className={`text-xs font-bold leading-tight ${styles.text}`}>{toast.title}</h4>
        <p className="text-[11px] text-neutral-700 mt-1 leading-normal">{toast.desc}</p>
      </div>
    </div>
  );
};
