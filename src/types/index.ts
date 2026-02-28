// ─── Tenant ─────────────────────────────────────────────────────────────────
export interface Tenant {
  id: number;
  name: string;
  cuit: string;
  address: string;
  created_at: string;
  updated_at: string;
}

// ─── Employee ────────────────────────────────────────────────────────────────
export type EmployeeStatus = "active" | "inactive" | "suspended";

export interface Employee {
  id: number;
  tenant_id: number;
  first_name: string;
  last_name: string;
  cuil: string;
  email: string;
  phone?: string;
  address?: string;
  hire_date: string;
  collective_agreement: string;   // Convenio Colectivo
  base_salary: number;            // Sueldo Básico
  status: EmployeeStatus;
  created_at: string;
  updated_at: string;
}

// ─── Concept ─────────────────────────────────────────────────────────────────
export type ConceptType = "remunerativo" | "no_remunerativo" | "descuento";

export interface Concept {
  id: number;
  tenant_id: number;
  code: string;
  name: string;
  type: ConceptType;
  is_percentage: boolean;
  percentage_value?: number;
  is_system: boolean;             // Conceptos que no se pueden eliminar (ej. jubilación)
  created_at: string;
}

// ─── Payroll ─────────────────────────────────────────────────────────────────
export type PayrollType = "mensual" | "sac" | "vacaciones";
export type PayrollStatus = "draft" | "closed" | "paid";

export interface Payroll {
  id: number;
  tenant_id: number;
  employee_id: number;
  employee?: Employee;
  period_month: number;           // 1-12
  period_year: number;
  type: PayrollType;
  status: PayrollStatus;
  gross_remunerative: number;     // Total haberes remunerativos
  gross_non_remunerative: number; // Total haberes no remunerativos
  total_discounts: number;        // Total descuentos
  net_salary: number;             // Neto a cobrar
  created_at: string;
  updated_at: string;
}

// ─── Payroll Detail ──────────────────────────────────────────────────────────
export interface PayrollDetail {
  id: number;
  payroll_id: number;
  concept_id: number;
  concept?: Concept;
  amount: number;
  calculation_base?: number;
  percentage_applied?: number;
}

// ─── Dashboard Metrics ───────────────────────────────────────────────────────
export interface LaborCostMetrics {
  period_month: number;
  period_year: number;
  total_employees: number;
  total_gross: number;
  total_discounts: number;
  total_net: number;
  total_non_remunerative: number;
}

// ─── API Response ─────────────────────────────────────────────────────────────
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}
