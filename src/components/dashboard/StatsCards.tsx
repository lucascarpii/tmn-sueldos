import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, DollarSign, TrendingDown, Banknote } from "lucide-react";
import { formatCurrency } from "@/lib/payroll-calculator";

// TODO: Replace with real data from API
const mockMetrics = {
  totalEmployees: 12,
  totalGross: 2_850_000,
  totalDiscounts: 484_500,
  totalNet: 2_365_500,
};

const stats = [
  {
    title: "Empleados Activos",
    value: mockMetrics.totalEmployees.toString(),
    description: "con liquidación en el período",
    icon: Users,
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950",
  },
  {
    title: "Total Bruto Remunerativo",
    value: formatCurrency(mockMetrics.totalGross),
    description: "suma de haberes brutos",
    icon: DollarSign,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-950",
  },
  {
    title: "Total Descuentos",
    value: formatCurrency(mockMetrics.totalDiscounts),
    description: "retenciones legales",
    icon: TrendingDown,
    color: "text-rose-600 dark:text-rose-400",
    bg: "bg-rose-50 dark:bg-rose-950",
  },
  {
    title: "Total Neto a Pagar",
    value: formatCurrency(mockMetrics.totalNet),
    description: "costo de bolsillo",
    icon: Banknote,
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50 dark:bg-violet-950",
  },
];

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="gap-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`rounded-md p-2 ${stat.bg}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
