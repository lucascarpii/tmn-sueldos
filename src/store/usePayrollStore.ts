import { create } from "zustand";
import { Payroll, PayrollDetail } from "@/types";

interface PayrollState {
  payrolls: Payroll[];
  selectedPayroll: Payroll | null;
  payrollDetails: PayrollDetail[];
  isLoading: boolean;
  error: string | null;
  filterMonth: number;
  filterYear: number;
  setPayrolls: (payrolls: Payroll[]) => void;
  selectPayroll: (payroll: Payroll | null) => void;
  setPayrollDetails: (details: PayrollDetail[]) => void;
  addPayroll: (payroll: Payroll) => void;
  updatePayroll: (updated: Payroll) => void;
  removePayroll: (id: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setFilter: (month: number, year: number) => void;
}

const now = new Date();

export const usePayrollStore = create<PayrollState>((set) => ({
  payrolls: [],
  selectedPayroll: null,
  payrollDetails: [],
  isLoading: false,
  error: null,
  filterMonth: now.getMonth() + 1,
  filterYear: now.getFullYear(),
  setPayrolls: (payrolls) => set({ payrolls }),
  selectPayroll: (payroll) => set({ selectedPayroll: payroll }),
  setPayrollDetails: (payrollDetails) => set({ payrollDetails }),
  addPayroll: (payroll) =>
    set((state) => ({ payrolls: [payroll, ...state.payrolls] })),
  updatePayroll: (updated) =>
    set((state) => ({
      payrolls: state.payrolls.map((p) => (p.id === updated.id ? updated : p)),
    })),
  removePayroll: (id) =>
    set((state) => ({
      payrolls: state.payrolls.filter((p) => p.id !== id),
    })),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setFilter: (filterMonth, filterYear) => set({ filterMonth, filterYear }),
}));
