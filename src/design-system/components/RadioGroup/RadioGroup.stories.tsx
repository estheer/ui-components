import type { Meta, StoryObj } from "@storybook/react-vite";
import { RadioGroup, RadioGroupItem } from "./RadioGroup";

const meta = {
  title: "Forms/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  args: {
    label: "Who should visit?",
    defaultValue: "vendor",
    orientation: "vertical",
    disabled: false,
    required: false,
  },
  argTypes: {
    label: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text" },
    orientation: { control: "inline-radio", options: ["vertical", "horizontal"] },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
  },
  render: (args) => (
    <RadioGroup {...args}>
      <RadioGroupItem value="vendor" label="A vendor" />
      <RadioGroupItem value="staff" label="Maintenance staff" />
      <RadioGroupItem value="resident" label="Nobody, the resident will fix it" />
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Horizontal: Story = { args: { orientation: "horizontal" } };

export const WithDescriptions: Story = {
  render: (args) => (
    <RadioGroup {...args} label="How should the agent book?" defaultValue="auto">
      <RadioGroupItem
        value="auto"
        label="Book the best quote"
        description="The agent picks the vendor and tells the resident."
      />
      <RadioGroupItem
        value="ask"
        label="Ask me first"
        description="You approve the vendor before anything is booked."
      />
    </RadioGroup>
  ),
};

export const WithError: Story = {
  args: { defaultValue: undefined, error: "Choose who should visit so the agent can book a slot." },
};

export const Disabled: Story = { args: { disabled: true } };
