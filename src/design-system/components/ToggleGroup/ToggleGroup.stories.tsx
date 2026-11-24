import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Droplets, Flame, Wrench, Zap } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "./ToggleGroup";

const dot = (color: string) => <span className={`size-1.5 rounded-full ${color}`} />;

const meta = {
  title: "Forms/ToggleGroup",
  component: ToggleGroup,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    type: "single",
    label: "Priority",
    variant: "segmented",
    fullWidth: false,
    disabled: false,
    defaultValue: "routine",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["segmented", "chips"] },
    type: { control: "inline-radio", options: ["single", "multiple"] },
    fullWidth: { control: "boolean" },
    label: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
  },
  render: (args) => (
    <div className="max-w-md">
      <ToggleGroup {...args}>
        <ToggleGroupItem value="emergency" icon={dot("bg-error")}>Emergency</ToggleGroupItem>
        <ToggleGroupItem value="urgent" icon={dot("bg-warning")}>Urgent</ToggleGroupItem>
        <ToggleGroupItem value="routine" icon={dot("bg-success")}>Routine</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

/** La "Priority" de "New work order". En `single` no se puede deseleccionar. */
export const Priority: Story = {};

export const FullWidth: Story = {
  args: {
    fullWidth: true,
    helperText: "Routine means fixed within 7 days. The agent books the next free slot.",
  },
};

export const WithError: Story = {
  args: { defaultValue: undefined, error: "Choose a priority so the agent knows how fast to act." },
};

export const Disabled: Story = { args: { disabled: true } };

/** Selección múltiple con chips: varias categorías a la vez. */
export const MultipleChips: Story = {
  render: () => (
    <ToggleGroup type="multiple" variant="chips" label="Category" defaultValue={["plumbing"]}>
      <ToggleGroupItem value="plumbing" icon={<Droplets />}>Plumbing</ToggleGroupItem>
      <ToggleGroupItem value="electrical" icon={<Zap />}>Electrical</ToggleGroupItem>
      <ToggleGroupItem value="hvac" icon={<Flame />}>HVAC</ToggleGroupItem>
      <ToggleGroupItem value="appliance" icon={<Wrench />}>Appliance</ToggleGroupItem>
    </ToggleGroup>
  ),
};

/** Controlado: el padre recibe siempre un valor válido en `single`. */
export const Controlled: Story = {
  render: () => {
    const [value, setValue] = React.useState("urgent");
    return (
      <div className="flex max-w-md flex-col gap-3">
        <ToggleGroup type="single" label="Priority" value={value} onValueChange={setValue}>
          <ToggleGroupItem value="emergency">Emergency</ToggleGroupItem>
          <ToggleGroupItem value="urgent">Urgent</ToggleGroupItem>
          <ToggleGroupItem value="routine">Routine</ToggleGroupItem>
        </ToggleGroup>
        <p className="text-xs text-muted-foreground" aria-live="polite">
          Selected: {value}
        </p>
      </div>
    );
  },
};
