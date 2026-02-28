import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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

// TODO: Replace with real API data
const mockRows = [
  { month: 12, year: 2025, employees: 12, gross: 2_850_000, discounts: 484_500, net: 2_365_500 },
  { month: 11, year: 2025, employees: 11, gross: 2_640_000, discounts: 448_800, net: 2_191_200 },
  { month: 10, year: 2025, employees: 11, gross: 2_590_000, discounts: 440_300, net: 2_149_700 },
  { month:  9, year: 2025, employees: 10, gross: 2_300_000, discounts: 391_000, net: 1_909_000 },
];

export function LaborCostTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Costo Laboral por Período</CardTitle>
        <CardDescription>Histórico de liquidaciones cerradas</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Período</TableHead>
              <TableHead className="text-right">Empleados</TableHead>
              <TableHead className="text-right">Bruto Remunerativo</TableHead>
              <TableHead className="text-right">Descuentos</TableHead>
              <TableHead className="text-right">Neto Total</TableHead>
              <TableHead className="text-right">Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockRows.map((row) => (
              <TableRow key={`${row.month}-${row.year}`}>
                <TableCell className="font-medium">
                  {getPeriodLabel(row.month, row.year)}
                </TableCell>
                <TableCell className="text-right">{row.employees}</TableCell>
                <TableCell className="text-right">
                  {formatCurrency(row.gross)}
                </TableCell>
                <TableCell className="text-right text-rose-500">
                  {formatCurrency(row.discounts)}
                </TableCell>
                <TableCell className="text-right font-semibold">
                  {formatCurrency(row.net)}
                </TableCell>
                <TableCell className="text-right">
                  <Badge variant="secondary">Cerrado</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
