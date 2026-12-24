import { Outlet } from "react-router-dom";
import Header from "./Header";
import CustomerNav from "./CustomerNav";

export default function CustomerLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pb-20">
        <Outlet />
      </main>
      <CustomerNav />
    </div>
  );
}
