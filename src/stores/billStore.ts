import { create } from "zustand";
import type { Bill, AlertRecord, VerificationResult } from "@/types";
import { MOCK_BILLS, MOCK_ALERTS, MOCK_VERIFICATIONS } from "@/constants/mockData";

interface BillState {
  bills: Bill[];
  alerts: AlertRecord[];
  verifications: VerificationResult[];
  addBill: (bill: Bill) => void;
  addAlert: (alert: AlertRecord) => void;
  addVerification: (v: VerificationResult) => void;
  updateAlertStatus: (id: string, status: AlertRecord["status"], notes?: string) => void;
  updateBillStatus: (id: string, status: Bill["paymentStatus"]) => void;
}

export const useBillStore = create<BillState>((set) => ({
  bills: MOCK_BILLS,
  alerts: MOCK_ALERTS,
  verifications: MOCK_VERIFICATIONS,

  addBill: (bill) =>
    set((state) => {
      const newBills = [bill, ...state.bills];
      return { bills: newBills };
    }),

  addAlert: (alert) =>
    set((state) => ({ alerts: [alert, ...state.alerts] })),

  addVerification: (v) =>
    set((state) => ({ verifications: [v, ...state.verifications] })),

  updateAlertStatus: (id, status, notes) =>
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === id
          ? { ...a, status, notes: notes || a.notes, resolvedAt: status === "resolved" ? new Date().toISOString() : a.resolvedAt }
          : a
      ),
    })),

  updateBillStatus: (id, status) =>
    set((state) => ({
      bills: state.bills.map((b) => (b.id === id ? { ...b, paymentStatus: status } : b)),
    })),
}));
