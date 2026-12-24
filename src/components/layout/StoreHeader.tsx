import { Link } from "react-router-dom";
import { Shield } from "lucide-react";
import { STORE_CONFIG } from "@/constants/config";

export default function StoreHeader() {
  return (
    <header className="sticky top-0 z-header border-b border-border bg-background/90 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-3">
        <Link to="/store/verify" className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-orange-500/20 flex items-center justify-center border border-orange-500/30">
            <Shield className="size-4 text-orange-400" />
          </div>
          <div>
            <span className="font-display text-sm font-bold block leading-tight">SmartCart</span>
            <span className="text-[10px] text-orange-400 font-display">STORE MODE</span>
          </div>
        </Link>
        <div className="text-right">
          <p className="text-xs font-medium">{STORE_CONFIG.name}</p>
          <p className="text-[10px] text-muted-foreground">Exit Gate Verification</p>
        </div>
      </div>
    </header>
  );
}
