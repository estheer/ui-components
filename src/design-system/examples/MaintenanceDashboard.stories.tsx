import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronDown, ChevronRight, Wrench } from "lucide-react";
import { Alert } from "../components/Alert";
import { Avatar } from "../components/Avatar";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/Card";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/Dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "../components/DropdownMenu";
import { Progress } from "../components/Progress";
import { SearchInput } from "../components/SearchInput";
import { Select } from "../components/Select";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableEmpty,
  TableGroupRow,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/Table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/Tabs";
import { Textarea } from "../components/Textarea";
import { ToggleGroup, ToggleGroupItem } from "../components/ToggleGroup";
import { AppSidebar } from "./AppSidebar";
import { WeeklyRequestsChart, type WeekPoint } from "./WeeklyRequestsChart";

/**
 * Prueba de integración del sistema: reproduce el dashboard "Maintenance" de `references/image1.png`
 * solo con componentes del sistema. Todo lo que no existía como componente (gráfica semanal, lista
 * de categorías) se ha montado aquí o en `examples/` y es candidato a promoverse.
 */
const meta = {
  title: "Examples/Maintenance dashboard",
  parameters: { layout: "fullscreen", docs: { story: { inline: false, iframeHeight: 900 } } },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// ───────── Datos ─────────

const weeks: WeekPoint[] = [
  { label: "Aug 24", vendor: 21, self: 5 },
  { label: "Aug 31", vendor: 24, self: 6 },
  { label: "Sep 7", vendor: 19, self: 4 },
  { label: "Sep 14", vendor: 26, self: 7 },
  { label: "Sep 21", vendor: 28, self: 6 },
  { label: "Sep 28", vendor: 25, self: 8 },
  { label: "Oct 5", vendor: 27, self: 6 },
  { label: "Oct 12", vendor: 31, self: 7 },
];

const categories = [
  { name: "Plumbing", count: 30 },
  { name: "HVAC", count: 21 },
  { name: "Appliances", count: 17 },
  { name: "Other", count: 16 },
  { name: "Electrical", count: 12 },
];

type Priority = "Emergency" | "Urgent" | "Normal" | "Low";
type Tone = "primary" | "warning" | "neutral";
type Filter = "open" | "vendor" | "owner" | "scheduled" | "done";

interface WorkOrder {
  id: string;
  title: string;
  location: string;
  property: string;
  priority: Priority;
  status: string;
  statusTone: Tone;
  filter: Filter;
  assigned: { name: string; kind: "agent" | "person" };
  slaLeft: string;
  slaUsed: number;
  slaVariant: "primary" | "warning" | "error";
  updated: string;
  atRisk: boolean;
}

const orders: WorkOrder[] = [
  { id: "1", title: "No heat in a bedroom", location: "Riverside Commons · 4", property: "Riverside Commons", priority: "Emergency", status: "Vendor on the way", statusTone: "primary", filter: "vendor", assigned: { name: "Northside HVAC", kind: "person" }, slaLeft: "2h left", slaUsed: 92, slaVariant: "error", updated: "8 min", atRisk: true },
  { id: "2", title: "Leak under kitchen sink", location: "214 Elm St · 2", property: "Elm St", priority: "Urgent", status: "Waiting on owner", statusTone: "warning", filter: "owner", assigned: { name: "Maintenance agent", kind: "agent" }, slaLeft: "1d 6h left", slaUsed: 60, slaVariant: "warning", updated: "12 min", atRisk: true },
  { id: "3", title: "Dishwasher not draining", location: "1120 Oak St · 2A", property: "Oak St", priority: "Normal", status: "Waiting on resident", statusTone: "neutral", filter: "open", assigned: { name: "Maintenance agent", kind: "agent" }, slaLeft: "8h left", slaUsed: 72, slaVariant: "warning", updated: "1 h", atRisk: true },
  { id: "4", title: "Window latch broken", location: "88 Pine Ave · 7A", property: "Pine Ave", priority: "Normal", status: "Entry notice pending", statusTone: "warning", filter: "open", assigned: { name: "Maintenance agent", kind: "agent" }, slaLeft: "10h left", slaUsed: 66, slaVariant: "warning", updated: "2 h", atRisk: true },
  { id: "5", title: "Smoke detector chirping", location: "Eastgate Lofts · 6D", property: "Eastgate Lofts", priority: "Normal", status: "Scheduled Thu", statusTone: "primary", filter: "scheduled", assigned: { name: "Daniel Ortiz", kind: "person" }, slaLeft: "3d left", slaUsed: 35, slaVariant: "primary", updated: "3 h", atRisk: false },
  { id: "6", title: "HVAC filters for 18 units", location: "Eastgate Lofts", property: "Eastgate Lofts", priority: "Low", status: "Waiting on you", statusTone: "warning", filter: "open", assigned: { name: "Maintenance agent", kind: "agent" }, slaLeft: "6d left", slaUsed: 15, slaVariant: "primary", updated: "6 h", atRisk: false },
];

const priorityBadge = {
  Emergency: { variant: "error", dot: true },
  Urgent: { variant: "warning", dot: true },
  Normal: { variant: "neutral", dot: false },
  Low: { variant: "neutral", dot: false },
} as const;

const properties = ["All properties", "Riverside Commons", "Eastgate Lofts"] as const;

// ───────── Piezas locales ─────────

function RequestsByCategory() {
  const total = categories.reduce((sum, c) => sum + c.count, 0);
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between gap-3">
        <CardTitle>Requests by category</CardTitle>
        <CardDescription className="tabular text-xs">October · {total} total</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 pt-1 pb-5">
        {/* Lista de barras ordenadas (no donut): son 5 partes con valores cercanos y se quieren comparar. */}
        {categories.map((category) => {
          const share = Math.round((category.count / total) * 100);
          return (
            <Progress
              key={category.name}
              label={category.name}
              valueLabel={`${category.count} · ${share}%`}
              value={share}
              size="md"
            />
          );
        })}
      </CardContent>
    </Card>
  );
}

function NewWorkOrderDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>New work order</Button>
      </DialogTrigger>
      <DialogContent size="md">
        <DialogHeader icon={<Wrench />}>
          <DialogTitle>New work order</DialogTitle>
          <DialogDescription>Describe the problem, the maintenance agent handles the rest.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <Select
            label="Property and unit"
            placeholder="Choose a property"
            options={[
              { value: "riverside", label: "Riverside Commons · Unit 12C" },
              { value: "eastgate", label: "Eastgate Lofts · Unit 6D" },
            ]}
          />
          <ToggleGroup type="single" label="Priority" defaultValue="routine" fullWidth>
            <ToggleGroupItem value="emergency" icon={<span className="size-1.5 rounded-full bg-error" />}>
              Emergency
            </ToggleGroupItem>
            <ToggleGroupItem value="urgent" icon={<span className="size-1.5 rounded-full bg-warning" />}>
              Urgent
            </ToggleGroupItem>
            <ToggleGroupItem value="routine" icon={<span className="size-1.5 rounded-full bg-success" />}>
              Routine
            </ToggleGroupItem>
          </ToggleGroup>
          <Textarea label="What is happening?" placeholder="Describe the problem in plain words" showCount maxLength={500} />
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Save as draft</Button>
          </DialogClose>
          <Button>Create work order</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AssignedCell({ assigned }: { assigned: WorkOrder["assigned"] }) {
  return (
    <span className="flex items-center gap-2">
      <Avatar name={assigned.name} size="xs" variant={assigned.kind === "agent" ? "agent" : "person"} />
      {assigned.name}
    </span>
  );
}

// ───────── Página ─────────

function Dashboard() {
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<Filter>("open");
  const [property, setProperty] = React.useState<(typeof properties)[number]>("All properties");

  const needle = query.trim().toLowerCase();
  const rows = orders.filter(
    (o) =>
      (filter === "open" || o.filter === filter) &&
      (property === "All properties" || o.property === property) &&
      (!needle || [o.title, o.location, o.assigned.name, o.status].some((v) => v.toLowerCase().includes(needle))),
  );
  const groups = [
    { label: "At risk", dot: "bg-warning", items: rows.filter((o) => o.atRisk) },
    { label: "On track", dot: "bg-success", items: rows.filter((o) => !o.atRisk) },
  ].filter((g) => g.items.length > 0);

  const clearFilters = () => {
    setQuery("");
    setFilter("open");
    setProperty("All properties");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <div className="hidden md:flex">
        <AppSidebar />
      </div>

      <main className="min-w-0 flex-1 overflow-y-auto p-6 lg:p-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4">
          <header className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-medium tracking-tight">Maintenance</h1>
              <p className="text-base text-muted-foreground">23 open · 4 at SLA risk · 86% on time this month</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-64">
                <SearchInput
                  placeholder="Search work orders"
                  aria-label="Search work orders"
                  value={query}
                  onValueChange={setQuery}
                />
              </div>
              <NewWorkOrderDialog />
            </div>
          </header>

          <section aria-label="Request trends" className="grid gap-4 lg:grid-cols-[3fr_2fr]">
            <WeeklyRequestsChart data={weeks} />
            <RequestsByCategory />
          </section>

          <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)} className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <TabsList aria-label="Work order status">
                <TabsTrigger value="open" count={23}>Open</TabsTrigger>
                <TabsTrigger value="vendor" count={6}>Waiting on vendor</TabsTrigger>
                <TabsTrigger value="owner" count={2}>Waiting on owner</TabsTrigger>
                <TabsTrigger value="scheduled" count={8}>Scheduled</TabsTrigger>
                <TabsTrigger value="done" count={31}>Done this week</TabsTrigger>
              </TabsList>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="secondary" size="sm">
                    {property}
                    <ChevronDown aria-hidden="true" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuRadioGroup value={property} onValueChange={(v) => setProperty(v as typeof property)}>
                    {properties.map((p) => (
                      <DropdownMenuRadioItem key={p} value={p}>
                        {p}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <Alert
              variant="agent"
              title="Maintenance agent · this week"
              action={
                <Button variant="secondary" size="sm">
                  See which
                  <ChevronRight aria-hidden="true" />
                </Button>
              }
            >
              Resolved 7 requests with self help guides before a vendor was needed, about $1,260 saved.
            </Alert>

            <TabsContent value={filter} className="mt-0">
              <Card className="overflow-hidden">
                <Table className="min-w-[56rem]">
                  <TableCaption className="sr-only">Work orders</TableCaption>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead>Work order</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Assigned</TableHead>
                      <TableHead className="w-40">SLA</TableHead>
                      <TableHead className="text-right">Updated</TableHead>
                    </TableRow>
                  </TableHeader>
                  {rows.length === 0 ? (
                    <TableBody>
                      <TableEmpty
                        colSpan={6}
                        title="No work orders match these filters"
                        description="Try another status or property, or clear the search."
                        action={
                          <Button size="sm" variant="outline" onClick={clearFilters}>
                            Clear filters
                          </Button>
                        }
                      />
                    </TableBody>
                  ) : (
                    groups.map((group) => (
                      <TableBody key={group.label}>
                        <TableGroupRow colSpan={6}>
                          <span className="flex items-center gap-2">
                            <span aria-hidden="true" className={`size-1.5 rounded-full ${group.dot}`} />
                            {group.label}
                            <span className="tabular font-normal text-muted-foreground">{group.items.length}</span>
                          </span>
                        </TableGroupRow>
                        {group.items.map((order) => {
                          const priority = priorityBadge[order.priority];
                          return (
                            <TableRow key={order.id}>
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <span
                                    aria-hidden="true"
                                    className="grid size-9 shrink-0 place-items-center rounded-md bg-background text-muted-foreground"
                                  >
                                    <Wrench className="size-4" />
                                  </span>
                                  <div className="flex flex-col">
                                    <span className="font-medium">{order.title}</span>
                                    <span className="text-xs text-muted-foreground">{order.location}</span>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge variant={priority.variant} dot={priority.dot}>
                                  {order.priority}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge variant={order.statusTone === "neutral" ? "neutral" : order.statusTone} dot>
                                  {order.status}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <AssignedCell assigned={order.assigned} />
                              </TableCell>
                              <TableCell>
                                <Progress
                                  aria-label={`SLA for ${order.title}`}
                                  valueLabel={order.slaLeft}
                                  value={order.slaUsed}
                                  variant={order.slaVariant}
                                  size="sm"
                                />
                              </TableCell>
                              <TableCell className="tabular text-right text-muted-foreground">{order.updated}</TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    ))
                  )}
                </Table>
                <CardFooter>
                  <span aria-live="polite">
                    Showing {rows.length} of 23 open work orders
                  </span>
                  <Button variant="ghost" size="sm" className="text-primary-link">
                    View all
                    <ChevronRight aria-hidden="true" />
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

/** Interactivo: busca, filtra por estado o propiedad, abre "New work order" y alterna la gráfica a tabla. */
export const Default: Story = {
  render: () => <Dashboard />,
};
