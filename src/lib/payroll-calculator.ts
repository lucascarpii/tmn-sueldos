import { Concept } from "@/types";

// ─── Statutory Deductions (Argentine Labour Law) ─────────────────────────────
export const STATUTORY_DEDUCTIONS = [
  { code: "JUB", name: "Jubilación", percentage: 0.11 },
  { code: "L19032", name: "Ley 19.032 (PAMI)", percentage: 0.03 },
  { code: "OS", name: "Obra Social", percentage: 0.03 },
] as const;

export interface ConceptLine {
  concept: Concept;
  amount: number;
  calculationBase?: number;
  percentageApplied?: number;
}

export interface PayrollCalculationResult {
  lines: ConceptLine[];
  grossRemunerative: number;
  grossNonRemunerative: number;
  totalDiscounts: number;
  netSalary: number;
}

// ─── Core Calculation ─────────────────────────────────────────────────────────
// Neto = (Haberes Remunerativos - Descuentos) + Haberes No Remunerativos
export function calculatePayroll(
  baseSalary: number,
  extraConcepts: ConceptLine[] = []
): PayrollCalculationResult {
  const lines: ConceptLine[] = [...extraConcepts];

  // Sum remunerative haber concepts (including base salary)
  const remunerativeLines = lines.filter((l) => l.concept.type === "remunerativo");
  const grossRemunerative =
    baseSalary + remunerativeLines.reduce((acc, l) => acc + l.amount, 0);

  // Non-remunerative
  const nonRemunerativeLines = lines.filter((l) => l.concept.type === "no_remunerativo");
  const grossNonRemunerative = nonRemunerativeLines.reduce((acc, l) => acc + l.amount, 0);

  // Statutory discounts applied on gross remunerative
  const statutoryLines: ConceptLine[] = STATUTORY_DEDUCTIONS.map((d) => ({
    concept: {
      id: 0,
      tenant_id: 0,
      code: d.code,
      name: d.name,
      type: "descuento",
      is_percentage: true,
      percentage_value: d.percentage * 100,
      is_system: true,
      created_at: "",
    } as Concept,
    amount: round2(grossRemunerative * d.percentage),
    calculationBase: grossRemunerative,
    percentageApplied: d.percentage * 100,
  }));

  // Additional discount concepts
  const extraDiscountLines = lines.filter((l) => l.concept.type === "descuento");
  const allDiscountLines = [...statutoryLines, ...extraDiscountLines];

  const totalDiscounts = allDiscountLines.reduce((acc, l) => acc + l.amount, 0);
  const netSalary = round2(grossRemunerative - totalDiscounts + grossNonRemunerative);

  return {
    lines: [...remunerativeLines, ...nonRemunerativeLines, ...allDiscountLines],
    grossRemunerative: round2(grossRemunerative),
    grossNonRemunerative: round2(grossNonRemunerative),
    totalDiscounts: round2(totalDiscounts),
    netSalary,
  };
}

// ─── SAC (Aguinaldo) Calculation ─────────────────────────────────────────────
export function calculateSAC(
  bestMonthlyRemuneration: number,
  workedDays: number,
  semesterDays: number = 184
): number {
  return round2((bestMonthlyRemuneration / 12) * (workedDays / semesterDays) * 6);
}

// ─── Utilities ────────────────────────────────────────────────────────────────
export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
  }).format(value);
}

export function getPeriodLabel(month: number, year: number): string {
  const months = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
  ];
  return `${months[month - 1]} ${year}`;
}
