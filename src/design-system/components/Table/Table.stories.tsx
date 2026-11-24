import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { Card, CardFooter } from "../Card";
import { Checkbox } from "../Checkbox";
import { SearchInput } from "../SearchInput";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../Tabs";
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
  TableToolbar,
} from "./Table";

type Priority = "Emergency" | "Urgent" | "Normal" | "Low";

interface WorkOrder {
  id: string;
  title: string;
  location: string;
  priority: Priority;
  status: string;
  assigned: string;
  updated: string;
  atRisk: boolean;
}

const orders: WorkOrder[] = [
  { id: "1", title: "No heat in a bedroom", location: "Riverside Commons · 4", priority: "Emergency", status: "Vendor on the way", assigned: "Northside HVAC", updated: "8 min", atRisk: true },
  { id: "2", title: "Leak under kitchen sink", location: "214 Elm St · 2", priority: "Urgent", status: "Waiting on owner", assigned: "Maintenance agent", updated: "12 min", atRisk: true },
  { id: "3", title: "Dishwasher not draining", location: "1120 Oak St · 2A", priority: "Normal", status: "Waiting on resident", assigned: "Maintenance agent", updated: "1 h", atRisk: true },
  { id: "4", title: "Smoke detector chirping", location: "Eastgate Lofts · 6D", priority: "Normal", status: "Scheduled Thu", assigned: "Daniel Ortiz", updated: "3 h", atRisk: false },
  { id: "5", title: "HVAC filters for 18 units", location: "Eastgate Lofts", priority: "Low", status: "Waiting on you", assigned: "Maintenance agent", updated: "6 h", atRisk: false },
];

const priorityBadge: Record<Priority, { variant: "error" | "warning" | "neutral"; dot: boolean }> = {
  Emergency: { variant: "error", dot: true },
  Urgent: { variant: "warning", dot: true },
  Normal: { variant: "neutral", dot: false },
  Low: { variant: "neutral", dot: false },
};

function PriorityBadge({ priority }: { priority: Priority }) {
  const { variant, dot } = priorityBadge[priority];
  return (
    <Badge variant={variant} dot={dot}>
      {priority}
    </Badge>
  );
}

function WorkOrderCell({ order }: { order: WorkOrder }) {
  return (
    <div className="flex flex-col">
      <span className="font-medium">{order.title}</span>
      <span className="text-xs text-muted-foreground">{order.location}</span>
    </div>
  );
}

const meta = {
  title: "Data display/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="overflow-hidden">
      <Table>
        <TableCaption className="sr-only">Open work orders</TableCaption>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Work order</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Assigned</TableHead>
            <TableHead className="text-right">Updated</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>
                <WorkOrderCell order={order} />
              </TableCell>
              <TableCell>
                <PriorityBadge priority={order.priority} />
              </TableCell>
              <TableCell>{order.status}</TableCell>
              <TableCell>{order.assigned}</TableCell>
              <TableCell className="tabular text-right text-muted-foreground">{order.updated}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <CardFooter>
        <span>Showing 5 of 23 open work orders</span>
      </CardFooter>
    </Card>
  ),
};

/** Fila de grupo a todo el ancho, como "At risk" / "On track" en el dashboard. */
export const Grouped: Story = {
  render: () => {
    const groups = [
      { label: "At risk", items: orders.filter((o) => o.atRisk) },
      { label: "On track", items: orders.filter((o) => !o.atRisk) },
    ];
    return (
      <Card className="overflow-hidden">
        <Table>
          <TableCaption className="sr-only">Open work orders grouped by SLA risk</TableCaption>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Work order</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Assigned</TableHead>
            </TableRow>
          </TableHeader>
          {groups.map((group) => (
            <TableBody key={group.label}>
              <TableGroupRow colSpan={4}>
                {group.label}{" "}
                <span className="tabular font-normal text-muted-foreground">{group.items.length}</span>
              </TableGroupRow>
              {group.items.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <WorkOrderCell order={order} />
                  </TableCell>
                  <TableCell>
                    <PriorityBadge priority={order.priority} />
                  </TableCell>
                  <TableCell>{order.status}</TableCell>
                  <TableCell>{order.assigned}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          ))}
        </Table>
      </Card>
    );
  },
};

/** Orden por columna y selección de filas. El estado vive en quien usa la tabla. */
export const SortableAndSelectable: Story = {
  render: () => {
    type SortKey = "title" | "priority";
    const priorityRank: Record<Priority, number> = { Emergency: 0, Urgent: 1, Normal: 2, Low: 3 };

    const [sort, setSort] = React.useState<{ key: SortKey; dir: "asc" | "desc" } | null>(null);
    const [selected, setSelected] = React.useState<string[]>(["2"]);

    const rows = React.useMemo(() => {
      if (!sort) return orders;
      const sign = sort.dir === "asc" ? 1 : -1;
      return [...orders].sort((a, b) =>
        sort.key === "title"
          ? sign * a.title.localeCompare(b.title)
          : sign * (priorityRank[a.priority] - priorityRank[b.priority]),
      );
    }, [sort]);

    const toggleSort = (key: SortKey) =>
      setSort((prev) =>
        prev?.key === key ? (prev.dir === "asc" ? { key, dir: "desc" } : null) : { key, dir: "asc" },
      );
    const dirOf = (key: SortKey) => (sort?.key === key ? sort.dir : "none");

    const all = selected.length === orders.length;
    const some = selected.length > 0 && !all;

    return (
      <Card className="overflow-hidden">
        <Table>
          <TableCaption className="sr-only">Open work orders, sortable and selectable</TableCaption>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-10">
                <Checkbox
                  aria-label="Select all work orders"
                  checked={all ? true : some ? "indeterminate" : false}
                  onCheckedChange={(value) => setSelected(value === true ? orders.map((o) => o.id) : [])}
                />
              </TableHead>
              <TableHead sortable sortDirection={dirOf("title")} onSort={() => toggleSort("title")}>
                Work order
              </TableHead>
              <TableHead sortable sortDirection={dirOf("priority")} onSort={() => toggleSort("priority")}>
                Priority
              </TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((order) => (
              <TableRow key={order.id} selected={selected.includes(order.id)}>
                <TableCell>
                  <Checkbox
                    aria-label={`Select ${order.title}`}
                    checked={selected.includes(order.id)}
                    onCheckedChange={(value) =>
                      setSelected((prev) =>
                        value === true ? [...prev, order.id] : prev.filter((id) => id !== order.id),
                      )
                    }
                  />
                </TableCell>
                <TableCell>
                  <WorkOrderCell order={order} />
                </TableCell>
                <TableCell>
                  <PriorityBadge priority={order.priority} />
                </TableCell>
                <TableCell>{order.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <CardFooter>
          <span aria-live="polite">{selected.length} selected</span>
        </CardFooter>
      </Card>
    );
  },
};

export const Empty: Story = {
  render: () => (
    <Card className="overflow-hidden">
      <Table>
        <TableCaption className="sr-only">Open work orders</TableCaption>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Work order</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableEmpty
            colSpan={3}
            title="No open work orders"
            description="New requests from residents show up here. You can also create one yourself."
            action={<Button size="sm">New work order</Button>}
          />
        </TableBody>
      </Table>
    </Card>
  ),
};

/**
 * Búsqueda + filtro por chips. El filtrado lo hace quien usa la tabla; `TableToolbar`
 * y `TableEmpty` solo dan estructura. El contador anuncia los resultados con `aria-live`.
 */
export const WithSearch: Story = {
  render: () => {
    const [query, setQuery] = React.useState("");
    const [filter, setFilter] = React.useState<"all" | "risk" | "track">("all");

    const needle = query.trim().toLowerCase();
    const rows = orders.filter(
      (o) =>
        (filter === "all" || (filter === "risk" ? o.atRisk : !o.atRisk)) &&
        (!needle ||
          [o.title, o.location, o.assigned, o.status].some((v) => v.toLowerCase().includes(needle))),
    );

    return (
      <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
        <TabsList aria-label="SLA status">
          <TabsTrigger value="all" count={orders.length}>All</TabsTrigger>
          <TabsTrigger value="risk" count={orders.filter((o) => o.atRisk).length}>At risk</TabsTrigger>
          <TabsTrigger value="track" count={orders.filter((o) => !o.atRisk).length}>On track</TabsTrigger>
        </TabsList>
        <TabsContent value={filter}>
          <Card className="overflow-hidden">
            <TableToolbar>
              <SearchInput
                size="sm"
                placeholder="Search work orders"
                aria-label="Search work orders"
                value={query}
                onValueChange={setQuery}
              />
            </TableToolbar>
            <Table>
              <TableCaption className="sr-only">Work orders matching your search</TableCaption>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Work order</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.length === 0 ? (
                  <TableEmpty
                    colSpan={4}
                    title={`No work orders match “${query}”`}
                    description="Check the spelling or try a property name."
                    action={
                      <Button size="sm" variant="outline" onClick={() => { setQuery(""); setFilter("all"); }}>
                        Clear search
                      </Button>
                    }
                  />
                ) : (
                  rows.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <WorkOrderCell order={order} />
                      </TableCell>
                      <TableCell>
                        <PriorityBadge priority={order.priority} />
                      </TableCell>
                      <TableCell>{order.status}</TableCell>
                      <TableCell>{order.assigned}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
            <CardFooter>
              <span aria-live="polite">
                Showing {rows.length} of {orders.length} work orders
              </span>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    );
  },
};
