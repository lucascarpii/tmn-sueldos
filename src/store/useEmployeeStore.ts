import { create } from "zustand";
import { Employee } from "@/types";

interface EmployeeState {
  employees: Employee[];
  selectedEmployee: Employee | null;
  isLoading: boolean;
  error: string | null;
  setEmployees: (employees: Employee[]) => void;
  selectEmployee: (employee: Employee | null) => void;
  addEmployee: (employee: Employee) => void;
  updateEmployee: (updated: Employee) => void;
  removeEmployee: (id: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useEmployeeStore = create<EmployeeState>((set) => ({
  employees: [],
  selectedEmployee: null,
  isLoading: false,
  error: null,
  setEmployees: (employees) => set({ employees }),
  selectEmployee: (employee) => set({ selectedEmployee: employee }),
  addEmployee: (employee) =>
    set((state) => ({ employees: [employee, ...state.employees] })),
  updateEmployee: (updated) =>
    set((state) => ({
      employees: state.employees.map((e) => (e.id === updated.id ? updated : e)),
    })),
  removeEmployee: (id) =>
    set((state) => ({
      employees: state.employees.filter((e) => e.id !== id),
    })),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));
