import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "./Textarea";

const meta = {
  title: "Forms/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
  args: {
    label: "What is happening?",
    placeholder: "Describe the problem in plain words",
    disabled: false,
    required: false,
    showCount: false,
  },
  argTypes: {
    label: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text", description: "Si tiene valor, el campo pasa a estado inválido." },
    showCount: { control: "boolean", description: "Requiere `maxLength`." },
    maxLength: { control: "number" },
    rows: { control: "number" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithCounter: Story = { args: { showCount: true, maxLength: 500 } };

export const WithHelperText: Story = {
  args: { helperText: "Include where it is and when it started. The agent reads this first." },
};

export const WithError: Story = {
  args: {
    defaultValue: "Broken",
    error: "Add a few more words so the vendor knows what to bring.",
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Locked while the agent books a vendor." },
};
