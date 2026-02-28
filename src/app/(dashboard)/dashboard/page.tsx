import { AppHeader } from "@/components/layout/AppHeader";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { LaborCostTable } from "@/components/dashboard/LaborCostTable";

export default function DashboardPage() {
  return (
    <>
      <AppHeader title="Dashboard" />
      <div className="flex flex-col gap-6 p-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Resumen General</h2>
          <p className="text-muted-foreground">
            Métricas de costo laboral del período actual.
          </p>
        </div>
        <StatsCards />
        <LaborCostTable />
      </div>
    </>
  );
}
