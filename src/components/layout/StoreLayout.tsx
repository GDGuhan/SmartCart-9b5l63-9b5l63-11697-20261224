import { Outlet } from "react-router-dom";
import StoreHeader from "./StoreHeader";
import StoreNav from "./StoreNav";

export default function StoreLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <StoreHeader />
      <main className="flex-1 pb-20">
        <Outlet />
      </main>
      <StoreNav />
    </div>
  );
}
