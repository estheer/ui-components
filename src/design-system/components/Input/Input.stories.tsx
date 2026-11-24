import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input";

const meta = {
  title: "Forms/Input",
  component: Input,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Property and unit",
    placeholder: "Riverside Commons · Unit 12C",
    disabled: false,
    required: false,
  },
  argTypes: {
    label: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text", description: "Si tiene valor, el campo pasa a estado inválido." },
    size: { control: "inline-radio", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    type: { control: "select", options: ["text", "email", "password", "search", "tel"] },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithHelperText: Story = {
  args: { helperText: "Choose the building and unit where the issue is." },
};

export const Required: Story = { args: { required: true } };

export const WithError: Story = {
  args: {
    label: "Resident email",
    defaultValue: "amara@",
    type: "email",
    error: "Enter a valid email, like name@example.com.",
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Riverside Commons · Unit 12C" },
};

/** Hover y focus se ven al interactuar; aquí se muestran todos los estados juntos. */
export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Input label="Default" placeholder="Describe the problem in plain words" />
      <Input label="Filled" defaultValue="Water is dripping from the ceiling" />
      <Input
        label="Focus"
        defaultValue="Click to see focus ring"
        className="border-primary ring-4 ring-primary/15"
      />
      <Input label="Error" defaultValue="???" error="This field can't be empty." />
      <Input label="Disabled" disabled defaultValue="Locked by the agent" />
    </div>
  ),
};
