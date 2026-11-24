import type { Meta, StoryObj } from "@storybook/react-vite";
import { SlidersHorizontal } from "lucide-react";
import { Avatar } from "../Avatar";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { Checkbox } from "../Checkbox";
import { Select } from "../Select";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverTitle,
  PopoverTrigger,
} from "./Popover";

const meta = {
  title: "Overlays/Popover",
  component: PopoverContent,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    side: { control: "inline-radio", options: ["top", "right", "bottom", "left"] },
    align: { control: "inline-radio", options: ["start", "center", "end"] },
    showClose: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div className="h-80 w-96 pt-8 text-center">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PopoverContent>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Explicación del agente junto al dato que la motiva. Contenido de solo lectura. */
export const AgentExplanation: Story = {
  args: { side: "bottom", align: "center", showClose: true },
  render: (args) => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary">Why this vendor?</Button>
      </PopoverTrigger>
      <PopoverContent {...args} aria-label="Why the agent chose Northside HVAC" className="text-left">
        <div className="flex items-center gap-2.5 pr-8">
          <Avatar name="Maintenance agent" variant="agent" size="md" />
          <PopoverTitle>Why Northside HVAC</PopoverTitle>
        </div>
        <PopoverDescription className="mt-3">
          They are licensed, available today before 4 PM, and quoted $640, the lowest of three quotes.
          You can pick another vendor at any time.
        </PopoverDescription>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Badge variant="success" dot>Licensed</Badge>
          <Badge variant="primary">Lowest quote</Badge>
        </div>
      </PopoverContent>
    </Popover>
  ),
};

/** Formulario corto con confirmación. Radix atrapa el foco dentro y `Escape` lo cierra. */
export const FilterForm: Story = {
  args: { side: "bottom", align: "start" },
  render: (args) => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">
          <SlidersHorizontal aria-hidden="true" />
          Filters
        </Button>
      </PopoverTrigger>
      <PopoverContent {...args} aria-label="Filter work orders" className="w-80 text-left">
        <PopoverTitle>Filter work orders</PopoverTitle>
        <div className="mt-3 flex flex-col gap-4">
          <Select
            label="Property"
            placeholder="All properties"
            options={[
              { value: "riverside", label: "Riverside Commons" },
              { value: "willow", label: "Willow Park" },
              { value: "eastgate", label: "Eastgate Lofts" },
            ]}
          />
          <Checkbox label="Only at risk" description="Less than 25% of the SLA left." />
        </div>
        <PopoverFooter>
          <PopoverClose asChild>
            <Button variant="ghost" size="sm">Cancel</Button>
          </PopoverClose>
          <PopoverClose asChild>
            <Button size="sm">Apply filters</Button>
          </PopoverClose>
        </PopoverFooter>
      </PopoverContent>
    </Popover>
  ),
};

export const WithCloseButton: Story = {
  args: { side: "bottom", showClose: true },
  render: (args) => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary">What is an SLA?</Button>
      </PopoverTrigger>
      <PopoverContent {...args} aria-label="What is an SLA" className="text-left">
        <PopoverTitle className="pr-8">What is an SLA?</PopoverTitle>
        <PopoverDescription className="mt-1.5">
          It is the time we promise to respond. The bar shrinks as the deadline gets closer.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  ),
};

export const Placement: Story = {
  decorators: [
    (Story) => (
      <div className="flex h-72 w-[40rem] items-center justify-center">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className="flex gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">{side}</Button>
          </PopoverTrigger>
          <PopoverContent side={side} aria-label={`Popover on ${side}`} className="w-52 text-left">
            <PopoverDescription>Opens on the {side}. It flips if there is no room.</PopoverDescription>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  ),
};
