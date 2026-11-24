import * as React from "react";
import { Button } from "../components/Button";
import { Card, CardFooter, CardHeader, CardTitle } from "../components/Card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/Table";
import { Tooltip } from "../components/Tooltip";
import { cn } from "../lib/cn";

/**
 * Columnas apiladas de dos series. Ejemplo (no exportado): candidato a componente `BarChart`.
 * Aplica las reglas de dataviz: marcas finas (24px, extremo de datos redondeado a 4px, base recta),
 * hueco de 2px entre segmentos, rejilla hairline, leyenda (2 series), etiqueta solo en el último
 * valor, tooltip por columna con foco de teclado, y vista en tabla equivalente.
 * Los colores salen de `chart-1` y `chart-2`, validados con validate_palette.js.
 */

export interface WeekPoint {
  label: string;
  /** Serie 1: solicitudes con proveedor. */
  vendor: number;
  /** Serie 2: resueltas con guía de autoayuda. */
  self: number;
}

const SERIES = [
  { key: "vendor", name: "Vendor dispatched", swatch: "bg-chart-1" },
  { key: "self", name: "Solved with self help", swatch: "bg-chart-2" },
] as const;

export function WeeklyRequestsChart({ data, className }: { data: WeekPoint[]; className?: string }) {
  const [view, setView] = React.useState<"chart" | "table">("chart");
  const maxTotal = Math.max(...data.map((d) => d.vendor + d.self));
  const max = Math.ceil(maxTotal / 20) * 20;
  const ticks = [0, max / 2, max];

  return (
    <Card className={className}>
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <CardTitle>New requests per week</CardTitle>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {SERIES.map((series) => (
            <li key={series.key} className="flex items-center gap-1.5">
              <span aria-hidden="true" className={cn("size-2.5 rounded-sm", series.swatch)} />
              {series.name}
            </li>
          ))}
        </ul>
      </CardHeader>

      <div className="px-5 pb-4">
        {view === "chart" ? (
          // Alto = zona de trazado (7rem) + banda del eje X + hueco para la etiqueta del último valor.
          <div className="flex gap-2 pt-5">
            <div aria-hidden="true" className="relative h-28 w-6 shrink-0">
              {ticks.map((tick) => (
                <span
                  key={tick}
                  className="tabular absolute right-0 translate-y-1/2 text-2xs text-muted-foreground"
                  style={{ bottom: `${(tick / max) * 100}%` }}
                >
                  {tick}
                </span>
              ))}
            </div>

            <div className="min-w-0 flex-1">
              <div className="relative h-28">
                {ticks.map((tick) => (
                  <div
                    key={tick}
                    aria-hidden="true"
                    className="absolute inset-x-0 border-t border-border"
                    style={{ bottom: `${(tick / max) * 100}%` }}
                  />
                ))}
                <div className="absolute inset-0 flex items-end justify-between">
                  {data.map((point, index) => {
                    const total = point.vendor + point.self;
                    const segments = SERIES.map((s) => ({ ...s, value: point[s.key] })).filter(
                      (s) => s.value > 0,
                    );
                    const isLast = index === data.length - 1;
                    return (
                      <Tooltip
                        key={point.label}
                        content={`${point.label} · ${total} requests, ${point.self} self help`}
                      >
                        <button
                          type="button"
                          aria-label={`${point.label}: ${total} requests, ${point.vendor} vendor dispatched, ${point.self} solved with self help`}
                          className="flex h-full w-10 items-end justify-center rounded-md transition-colors hover:bg-primary-subtle/60 focus-visible:bg-primary-subtle/60 focus-visible:outline-2 focus-visible:outline-primary"
                        >
                          <span
                            className="relative flex w-6 flex-col-reverse gap-0.5"
                            style={{ height: `${(total / max) * 100}%` }}
                          >
                            {segments.map((segment, i) => (
                              <span
                                key={segment.key}
                                className={cn(
                                  "block w-full",
                                  segment.swatch,
                                  // Base recta; solo el extremo de datos (el segmento superior) va a 4px.
                                  i === segments.length - 1 && "rounded-t-[4px]",
                                )}
                                style={{ height: `${(segment.value / total) * 100}%` }}
                              />
                            ))}
                            {isLast && (
                              <span className="tabular absolute -top-5 left-1/2 -translate-x-1/2 text-xs font-medium text-foreground">
                                {total}
                              </span>
                            )}
                          </span>
                        </button>
                      </Tooltip>
                    );
                  })}
                </div>
              </div>
              <div aria-hidden="true" className="mt-1.5 flex justify-between">
                {data.map((point) => (
                  <span key={point.label} className="w-10 text-center text-2xs text-muted-foreground">
                    {point.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <Table>
            <TableCaption className="sr-only">New requests per week</TableCaption>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="px-0">Week of</TableHead>
                <TableHead className="text-right">Vendor dispatched</TableHead>
                <TableHead className="text-right">Solved with self help</TableHead>
                <TableHead className="px-0 text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((point) => (
                <TableRow key={point.label}>
                  <TableCell className="px-0 py-1.5">{point.label}</TableCell>
                  <TableCell className="tabular py-1.5 text-right">{point.vendor}</TableCell>
                  <TableCell className="tabular py-1.5 text-right">{point.self}</TableCell>
                  <TableCell className="tabular px-0 py-1.5 text-right font-medium">
                    {point.vendor + point.self}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <CardFooter className="justify-end py-2">
        <Button variant="ghost" size="sm" onClick={() => setView(view === "chart" ? "table" : "chart")}>
          {view === "chart" ? "View as table" : "View as chart"}
        </Button>
      </CardFooter>
    </Card>
  );
}
