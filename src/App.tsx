import { Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import CustomerLayout from "@/components/layout/CustomerLayout";
import StoreLayout from "@/components/layout/StoreLayout";
import Home from "@/pages/Home";
import Scan from "@/pages/Scan";
import Cart from "@/pages/Cart";
import Payment from "@/pages/Payment";
import BillQR from "@/pages/BillQR";
import Bills from "@/pages/Bills";
import StoreVerify from "@/pages/store/Verify";
import StoreAlerts from "@/pages/store/Alerts";
import StoreHistory from "@/pages/store/History";

export default function App() {
  return (
    <>
      <Routes>
        {/* Customer routes */}
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/scan" element={<Scan />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/bill/:billId" element={<BillQR />} />
          <Route path="/bills" element={<Bills />} />
        </Route>

        {/* Store / Admin routes */}
        <Route element={<StoreLayout />}>
          <Route path="/store/verify" element={<StoreVerify />} />
          <Route path="/store/alerts" element={<StoreAlerts />} />
          <Route path="/store/history" element={<StoreHistory />} />
        </Route>
      </Routes>
      <Toaster />
    </>
  );
}
