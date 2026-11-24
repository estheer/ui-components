import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "../Card";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../Table";
import { Progress } from "./Progress";

const meta = {
  title: "Data display/Progress",
  component: Progress,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Upload photos",
    valueLabel: "62%",
    value: 62,
    variant: "primary",
    size: "md",
  },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100 } },
    variant: { control: "inline-radio", options: ["primary", "success", "warning", "error"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    label: { control: "text" },
    valueLabel: { control: "text" },
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Progress label="On track" valueLabel="6d left" value={20} variant="primary" />
      <Progress label="Fine" valueLabel="3d left" value={45} variant="success" />
      <Progress label="Getting close" valueLabel="10h left" value={75} variant="warning" />
      <Progress label="Overdue" valueLabel="2h late" value={100} variant="error" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Progress aria-label="Small" size="sm" value={50} />
      <Progress aria-label="Medium" size="md" value={50} />
      <Progress aria-label="Large" size="lg" value={50} />
    </div>
  ),
};

/** Sin label visible: el nombre accesible es obligatorio (`aria-label`). */
export const WithoutVisibleLabel: Story = {
  args: { label: undefined, valueLabel: undefined, "aria-label": "Photo upload progress" },
};

/** Cuando no sabemos cuánto falta. Con `prefers-reduced-motion` la barra queda estática. */
export const Indeterminate: Story = {
  args: { value: null, valueLabel: undefined, label: "Finding available vendors" },
};

/** Valor que avanza: la barra anima el cambio. */
export const Animated: Story = {
  render: (args) => {
    const [value, setValue] = React.useState(10);
    React.useEffect(() => {
      const timer = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 10)), 800);
      return () => clearInterval(timer);
    }, []);
    return <Progress {...args} value={value} valueLabel={`${value}%`} />;
  },
};

/** La columna SLA del dashboard: color por urgencia + texto con el tiempo restante. */
export const SlaInTable: Story = {
  decorators: [
    (Story) => (
      <div className="w-[36rem]">
        <Story />
      </div>
    ),
  ],
  render: () => {
    const rows = [
      { title: "No heat in a bedroom", left: "2h left", value: 90, variant: "error" as const },
      { title: "Leak under kitchen sink", left: "1d 6h left", value: 60, variant: "warning" as const },
      { title: "Smoke detector chirping", left: "3d left", value: 30, variant: "primary" as const },
    ];
    return (
      <Card className="overflow-hidden">
        <Table>
          <TableCaption className="sr-only">Work orders by time left on the SLA</TableCaption>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Work order</TableHead>
              <TableHead className="w-48">SLA</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.title}>
                <TableCell className="font-medium">{row.title}</TableCell>
                <TableCell>
                  <Progress
                    aria-label={`SLA for ${row.title}`}
                    valueLabel={row.left}
                    value={row.value}
                    variant={row.variant}
                    size="sm"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    );
  },
};
