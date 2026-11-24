import type { Meta, StoryObj } from "@storybook/react-vite";
import { Info, Trash2 } from "lucide-react";
import { Button } from "../Button";
import { Tooltip, TooltipProvider } from "./Tooltip";

const meta = {
  title: "Overlays/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    content: "Oct 12 · 38 requests, 7 self help",
    side: "top",
    align: "center",
    delayDuration: 300,
    children: <Button variant="secondary">Hover or focus me</Button>,
  },
  argTypes: {
    content: { control: "text" },
    side: { control: "inline-radio", options: ["top", "right", "bottom", "left"] },
    align: { control: "inline-radio", options: ["start", "center", "end"] },
    delayDuration: { control: "number" },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="p-16">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Tooltip abierto para revisar el aspecto sin interactuar. */
export const OpenByDefault: Story = { args: { defaultOpen: true } };

/**
 * En un botón de solo icono, el nombre accesible lo da `aria-label`; el tooltip
 * lo hace visible para quien usa ratón. Deben decir lo mismo.
 */
export const IconButton: Story = {
  args: {
    content: "Delete draft",
    children: (
      <Button variant="ghost" size="sm" aria-label="Delete draft" className="size-8 px-0">
        <Trash2 aria-hidden="true" />
      </Button>
    ),
  },
};

export const Sides: Story = {
  render: () => (
    <TooltipProvider>
      <div className="flex gap-3">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side} side={side} content={`Shown on ${side}`}>
            <Button variant="outline" size="sm">
              {side}
            </Button>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  ),
};

/** Ayuda contextual junto a un texto. El icono es enfocable con teclado (botón). */
export const InlineHelp: Story = {
  render: () => (
    <div className="flex items-center gap-1.5 text-base">
      <span>SLA risk</span>
      <Tooltip content="A work order is at risk when less than 25% of its response time is left." side="right">
        <button
          type="button"
          aria-label="What does SLA risk mean?"
          className="grid size-5 place-items-center rounded-full text-muted-foreground hover:bg-primary-subtle hover:text-primary-subtle-foreground focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Info aria-hidden="true" className="size-3.5" />
        </button>
      </Tooltip>
    </div>
  ),
};

/**
 * Un botón `disabled` no recibe foco ni eventos de ratón, así que no muestra el tooltip.
 * Envuélvelo en un elemento enfocable y explica por qué está desactivado.
 */
export const DisabledButton: Story = {
  args: {
    content: "Choose a property before creating the work order.",
    children: (
      <span tabIndex={0} className="inline-flex rounded-full focus-visible:outline-2 focus-visible:outline-primary">
        <Button disabled>Create work order</Button>
      </span>
    ),
  },
};
