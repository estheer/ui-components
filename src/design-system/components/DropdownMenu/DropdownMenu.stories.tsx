import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronDown, Copy, MessageSquare, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "../Button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./DropdownMenu";

const meta = {
  title: "Overlays/DropdownMenu",
  component: DropdownMenuContent,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div className="h-72 w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DropdownMenuContent>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Menú de acciones de una fila: botón de solo icono + `aria-label` con el nombre de la fila. */
export const RowActions: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="size-8 px-0" aria-label="Actions for Leak under kitchen sink">
          <MoreHorizontal aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem icon={<MessageSquare />}>Message resident</DropdownMenuItem>
        <DropdownMenuItem icon={<Pencil />}>Edit work order</DropdownMenuItem>
        <DropdownMenuItem icon={<Copy />}>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<Trash2 />} destructive>
          Delete work order
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

/** Filtro de una sola opción, como "All properties". Es un grupo de radios. */
export const SingleChoiceFilter: Story = {
  render: () => {
    const [value, setValue] = React.useState("all");
    const labels: Record<string, string> = {
      all: "All properties",
      riverside: "Riverside Commons",
      willow: "Willow Park",
      eastgate: "Eastgate Lofts",
    };
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary">
            {labels[value]}
            <ChevronDown aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuRadioGroup value={value} onValueChange={setValue}>
            {Object.entries(labels).map(([key, label]) => (
              <DropdownMenuRadioItem key={key} value={key}>
                {label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};

/** Opciones independientes, como columnas visibles. El menú se mantiene abierto al marcar. */
export const MultipleChoice: Story = {
  render: () => {
    const [columns, setColumns] = React.useState({ priority: true, status: true, sla: false });
    const toggle = (key: keyof typeof columns) => (checked: boolean) =>
      setColumns((prev) => ({ ...prev, [key]: checked }));
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">
            Columns
            <ChevronDown aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Show columns</DropdownMenuLabel>
          {(["priority", "status", "sla"] as const).map((key) => (
            <DropdownMenuCheckboxItem
              key={key}
              checked={columns[key]}
              onCheckedChange={toggle(key)}
              onSelect={(event) => event.preventDefault()}
            >
              {key === "sla" ? "SLA" : key[0]?.toUpperCase() + key.slice(1)}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  },
};

/** Grupos con etiqueta y separadores, y un elemento desactivado. */
export const Grouped: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>
          Assign
          <ChevronDown aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Agents</DropdownMenuLabel>
          <DropdownMenuItem>Maintenance agent</DropdownMenuItem>
          <DropdownMenuItem>Leasing agent</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Vendors</DropdownMenuLabel>
          <DropdownMenuItem>Northside HVAC</DropdownMenuItem>
          <DropdownMenuItem disabled>Eastgate Plumbing · unavailable</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};
