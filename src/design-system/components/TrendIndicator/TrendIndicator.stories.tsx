import type { Meta, StoryObj } from "@storybook/react-vite";
import { TrendIndicator } from "./TrendIndicator";

const meta = {
  title: "Data display/TrendIndicator",
  component: TrendIndicator,
  tags: ["autodocs"],
  args: {
    delta: 2,
    label: (d) => (d > 0 ? `Up ${d} places` : d < 0 ? `Down ${-d} places` : "Same place"),
  },
} satisfies Meta<typeof TrendIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Up: Story = {};
export const Down: Story = { args: { delta: -3 } };
export const Same: Story = { args: { delta: 0 } };
/** Sin comparación posible (todavía no estaba en la lista): no pinta nada. */
export const NoData: Story = { args: { delta: null } };
