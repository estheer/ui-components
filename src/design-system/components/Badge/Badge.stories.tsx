import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";

const variants = ["neutral", "primary", "success", "warning", "error", "solid"] as const;

const meta = {
  title: "Data display/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "Urgent", variant: "warning", dot: true },
  argTypes: {
    variant: { control: "select", options: variants },
    dot: { control: "boolean", description: "Punto de color antes del texto." },
    children: { control: "text" },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {variants.map((v) => (
        <Badge key={v} variant={v}>
          {v}
        </Badge>
      ))}
    </div>
  ),
};

export const WithDot: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="error" dot>
        Emergency
      </Badge>
      <Badge variant="warning" dot>
        Urgent
      </Badge>
      <Badge variant="success" dot>
        Routine
      </Badge>
      <Badge variant="primary" dot>
        Vendor on the way
      </Badge>
      <Badge variant="neutral">Normal</Badge>
    </div>
  ),
};
