import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Forms/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: {
    label: "Notify the resident",
    disabled: false,
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
    checked: { control: "inline-radio", options: [true, false, "indeterminate"] },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithDescription: Story = {
  args: { description: "We send a text with the vendor name and arrival window." },
};

export const Checked: Story = { args: { defaultChecked: true } };

export const WithError: Story = {
  args: {
    label: "I have permission to enter the unit",
    error: "Confirm entry permission so the vendor can book a visit.",
  },
};

export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };

/** Patrón "seleccionar todo": el padre pasa `indeterminate` si hay selección parcial. */
export const IndeterminateSelectAll: Story = {
  render: () => {
    const items = ["Leak under kitchen sink", "Window latch broken", "Smoke detector chirping"];
    const [selected, setSelected] = React.useState<string[]>([items[0] as string]);
    const all = selected.length === items.length;
    const some = selected.length > 0 && !all;

    return (
      <div className="flex flex-col gap-3">
        <Checkbox
          label="Select all"
          checked={all ? true : some ? "indeterminate" : false}
          onCheckedChange={(value) => setSelected(value === true ? items : [])}
        />
        <div className="flex flex-col gap-2 pl-7">
          {items.map((item) => (
            <Checkbox
              key={item}
              label={item}
              checked={selected.includes(item)}
              onCheckedChange={(value) =>
                setSelected((prev) => (value === true ? [...prev, item] : prev.filter((i) => i !== item)))
              }
            />
          ))}
        </div>
      </div>
    );
  },
};
