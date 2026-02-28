import { AppHeader } from "@/components/layout/AppHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// TODO: Fetch from API + connect to useEmployeeStore
const mockEmployees = [
  { id: 1, name: "González, María", cuil: "27-30000001-4", agreement: "Comercio", salary: 250000, status: "active" },
  { id: 2, name: "López, Carlos",    cuil: "20-28000002-3", agreement: "SMATA",    salary: 310000, status: "active" },
  { id: 3, name: "Rodríguez, Ana",   cuil: "27-31000003-8", agreement: "Comercio", salary: 230000, status: "inactive" },
];

const statusLabel: Record<string, { label: string; variant: "default" | "secondary" | "destructive" }> = {
  active:   { label: "Activo",   variant: "default" },
  inactive: { label: "Inactivo", variant: "secondary" },
  suspended:{ label: "Suspendido", variant: "destructive" },
};

export default function EmployeesPage() {
  return (
    <>
      <AppHeader title="Empleados" />
      <div className="flex flex-col gap-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Empleados</h2>
            <p className="text-muted-foreground">Gestión del plantel de la empresa.</p>
          </div>
          <Button>
            <UserPlus className="mr-2 h-4 w-4" />
            Nuevo Empleado
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Plantel</CardTitle>
            <CardDescription>{mockEmployees.length} empleados registrados</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>CUIL</TableHead>
                  <TableHead>Convenio</TableHead>
                  <TableHead className="text-right">Sueldo Básico</TableHead>
                  <TableHead className="text-right">Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockEmployees.map((emp) => (
                  <TableRow key={emp.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">{emp.name}</TableCell>
                    <TableCell className="font-mono text-sm">{emp.cuil}</TableCell>
                    <TableCell>{emp.agreement}</TableCell>
                    <TableCell className="text-right">
                      {new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(emp.salary)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant={statusLabel[emp.status].variant}>
                        {statusLabel[emp.status].label}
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
