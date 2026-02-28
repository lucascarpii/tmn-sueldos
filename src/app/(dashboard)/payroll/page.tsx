import { AppHeader } from "@/components/layout/AppHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, getPeriodLabel } from "@/lib/payroll-calculator";

// TODO: Fetch from API + connect to usePayrollStore
const mockPayrolls = [
  { id: 1, employee: "González, María", month: 12, year: 2025, type: "mensual", gross: 250000, discounts: 42500, net: 207500, status: "draft" },
  { id: 2, employee: "López, Carlos",   month: 12, year: 2025, type: "mensual", gross: 310000, discounts: 52700, net: 257300, status: "closed" },
  { id: 3, employee: "Rodríguez, Ana",  month: 11, year: 2025, type: "mensual", gross: 230000, discounts: 39100, net: 190900, status: "paid" },
];

const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "outline" }> = {
  draft:  { label: "Borrador", variant: "outline" },
  closed: { label: "Cerrado",  variant: "secondary" },
  paid:   { label: "Pagado",   variant: "default" },
};

const typeMap: Record<string, string> = {
  mensual:    "Mensual",
  sac:        "SAC",
  vacaciones: "Vacaciones",
};

export default function PayrollPage() {
  return (
    <>
      <AppHeader title="Liquidaciones" />
      <div className="flex flex-col gap-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Liquidaciones</h2>
            <p className="text-muted-foreground">Recibos de haberes por empleado y período.</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nueva Liquidación
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recibos</CardTitle>
            <CardDescription>{mockPayrolls.length} liquidaciones encontradas</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Empleado</TableHead>
                  <TableHead>Período</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead className="text-right">Bruto</TableHead>
                  <TableHead className="text-right">Descuentos</TableHead>
                  <TableHead className="text-right">Neto</TableHead>
                  <TableHead className="text-right">Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPayrolls.map((p) => (
                  <TableRow key={p.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">{p.employee}</TableCell>
                    <TableCell>{getPeriodLabel(p.month, p.year)}</TableCell>
                    <TableCell>{typeMap[p.type]}</TableCell>
                    <TableCell className="text-right">{formatCurrency(p.gross)}</TableCell>
                    <TableCell className="text-right text-rose-500">{formatCurrency(p.discounts)}</TableCell>
                    <TableCell className="text-right font-semibold">{formatCurrency(p.net)}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant={statusMap[p.status].variant}>
                        {statusMap[p.status].label}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
