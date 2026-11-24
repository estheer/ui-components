import type { Meta, StoryObj } from "@storybook/react-vite";
import { Building2, User } from "lucide-react";
import { Select } from "./Select";

const properties = [
  { value: "riverside", label: "Riverside Commons · Unit 12C" },
  { value: "willow", label: "Willow Park · Unit 4A" },
  { value: "eastgate", label: "Eastgate Lofts · Unit 6D" },
  { value: "elm", label: "214 Elm St · Unit 2", disabled: true },
];

const meta = {
  title: "Forms/Select",
  component: Select,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="h-72 w-80">
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Property and unit",
    placeholder: "Choose a property",
    options: properties,
    disabled: false,
    required: false,
  },
  argTypes: {
    label: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text", description: "Si tiene valor, el campo pasa a estado inválido." },
    placeholder: { control: "text" },
    size: { control: "inline-radio", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    options: { control: "object" },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithValue: Story = { args: { defaultValue: "riverside" } };

export const WithHelperText: Story = {
  args: { helperText: "Only properties you manage appear here." },
};

export const WithIcons: Story = {
  args: {
    label: "Resident",
    placeholder: "Choose a resident",
    defaultValue: "amara",
    options: [
      { value: "amara", label: "Amara Okafor", icon: <User aria-hidden="true" className="size-4" /> },
      { value: "daniel", label: "Daniel Ortiz", icon: <User aria-hidden="true" className="size-4" /> },
      {
        value: "building",
        label: "Whole building",
        icon: <Building2 aria-hidden="true" className="size-4" />,
      },
    ],
  },
};

export const WithError: Story = {
  args: { error: "Choose a unit so the agent can find the right vendors." },
};

export const Disabled: Story = { args: { disabled: true, defaultValue: "riverside" } };
