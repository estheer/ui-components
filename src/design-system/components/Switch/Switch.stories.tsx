import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "./Switch";

const meta = {
  title: "Forms/Switch",
  component: Switch,
  tags: ["autodocs"],
  args: {
    label: "Let the agent book vendors",
    disabled: false,
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    disabled: { control: "boolean" },
    checked: { control: "boolean" },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithDescription: Story = {
  args: { description: "You still approve anything over $500.", defaultChecked: true },
};

export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };

/** Sin label visible: pasa siempre `aria-label`. */
export const IconOnly: Story = {
  args: { label: undefined, "aria-label": "Let the agent book vendors" },
};
