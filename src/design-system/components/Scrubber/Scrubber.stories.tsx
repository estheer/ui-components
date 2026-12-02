import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Scrubber } from "./Scrubber";

const meta = {
  title: "Actions/Scrubber",
  component: Scrubber,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Track for moving through a long, anonymous sequence of steps. Use `Stepper` instead when the steps are few and named.",
      },
    },
  },
  args: { value: 12, count: 148, onValueChange: () => {} },
} satisfies Meta<typeof Scrubber>;

export default meta;
type Story = StoryObj<typeof meta>;

function Controlled(args: React.ComponentProps<typeof Scrubber>) {
  const [value, setValue] = React.useState(args.value);
  return <Scrubber {...args} value={value} onValueChange={setValue} />;
}

export const Default: Story = { render: (args) => <Controlled {...args} /> };

/** Marks the steps where something actually changes. */
export const WithTicks: Story = {
  render: (args) => <Controlled {...args} />,
  args: { ticks: [4, 11, 23, 48, 77, 92, 130] },
};

export const WithLabel: Story = {
  render: (args) => <Controlled {...args} />,
  args: { label: "Step" },
};

export const WithoutCounter: Story = {
  render: (args) => <Controlled {...args} />,
  args: { hideCounter: true },
};

export const SingleStep: Story = {
  render: (args) => <Controlled {...args} />,
  args: { value: 0, count: 1 },
};
