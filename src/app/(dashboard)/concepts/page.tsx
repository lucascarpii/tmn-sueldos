import { AppHeader } from "@/components/layout/AppHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Lock } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const typeLabels: Record<string, { label: string; variant: "default" | "secondary" | "destructive" }> = {
  remunerativo:    { label: "Remunerativo",     variant: "default" },
  no_remunerativo: { label: "No Remunerativo",  variant: "secondary" },
  descuento:       { label: "Descuento",         variant: "destructive" },
};

const mockConcepts = [
  { id: 1, code: "SB",     name: "Sueldo Básico",       type: "remunerativo",    isSystem: true,  pct: null },
  { id: 2, code: "JUB",    name: "Jubilación",           type: "descuento",       isSystem: true,  pct: 11 },
  { id: 3, code: "L19032", name: "Ley 19.032 (PAMI)",    type: "descuento",       isSystem: true,  pct: 3 },
  { id: 4, code: "OS",     name: "Obra Social",           type: "descuento",       isSystem: true,  pct: 3 },
  { id: 5, code: "HE",     name: "Horas Extras",          type: "remunerativo",    isSystem: false, pct: null },
  { id: 6, code: "VT",     name: "Viáticos",              type: "no_remunerativo", isSystem: false, pct: null },
];

export default function ConceptsPage() {
  return (
    <>
      <AppHeader title="Conceptos" />
      <div className="flex flex-col gap-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Conceptos</h2>
            <p className="text-muted-foreground">
              Haberes remunerativos, no remunerativos y descuentos.
            </p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Concepto
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Tabla de Conceptos</CardTitle>
            <CardDescription>
              Los conceptos marcados con <Lock className="inline h-3 w-3" /> son del sistema y no se pueden eliminar.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Código</TableHead>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead className="text-right">% Aplicado</TableHead>
                  <TableHead className="text-right">Sistema</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockConcepts.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-mono text-sm font-semibold">{c.code}</TableCell>
                    <TableCell>{c.name}</TableCell>
                    <TableCell>
                      <Badge variant={typeLabels[c.type].variant}>
                        {typeLabels[c.type].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {c.pct != null ? `${c.pct}%` : "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      {c.isSystem ? (
                        <Lock className="ml-auto h-4 w-4 text-muted-foreground" />
                      ) : (
                        "—"
                      )}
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
