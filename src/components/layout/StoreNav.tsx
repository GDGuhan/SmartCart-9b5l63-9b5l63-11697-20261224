import { Link, useLocation } from "react-router-dom";
import { ScanLine, AlertTriangle, History, ChevronLeft } from "lucide-react";
import { NAV_ITEMS_STORE } from "@/constants/config";

const ICONS: Record<string, React.ReactNode> = {
  "/store/verify": <ScanLine className="size-5" />,
  "/store/alerts": <AlertTriangle className="size-5" />,
  "/store/history": <History className="size-5" />,
};

export default function StoreNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-nav border-t border-border bg-background/95 backdrop-blur-sm">
      <div className="flex items-center justify-around py-2">
        <Link
          to="/"
          className="flex flex-col items-center gap-0.5 px-4 py-1 text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-5" />
          <span className="text-[10px] font-medium">Customer</span>
        </Link>
        {NAV_ITEMS_STORE.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`relative flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {ICONS[item.path]}
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
