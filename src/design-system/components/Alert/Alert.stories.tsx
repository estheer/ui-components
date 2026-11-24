import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button";
import { Alert } from "./Alert";

const variants = ["info", "agent", "success", "warning", "error"] as const;

const meta = {
  title: "Feedback/Alert",
  component: Alert,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[34rem]">
        <Story />
      </div>
    ),
  ],
  args: {
    variant: "info",
    title: "Owner approval needed",
    children: "The quote is $640, above the $500 limit. We asked Robert Hale to approve it.",
  },
  argTypes: {
    variant: { control: "select", options: variants },
    title: { control: "text" },
    children: { control: "text", description: "Descripción." },
    onDismiss: { action: "dismissed", description: "Si se pasa, aparece el botón de cierre." },
    action: { control: false },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Alert variant="info" title="Synced with Rentvine">
        Work orders were updated 2 minutes ago.
      </Alert>
      <Alert variant="agent" title="Maintenance agent · this week">
        Resolved 7 requests with self help guides, about $1,260 saved.
      </Alert>
      <Alert variant="success" title="Work order created">
        Rapid Rooter is booked for Thursday, 9 to 11 AM.
      </Alert>
      <Alert variant="warning" title="Entry notice pending">
        Send the entry notice to the resident before the visit.
      </Alert>
      <Alert variant="error" title="We couldn't book the vendor">
        Rapid Rooter didn't confirm. Try another vendor or message the resident.
      </Alert>
    </div>
  ),
};

export const Dismissible: Story = {
  args: { variant: "warning", title: "Entry notice pending", onDismiss: () => {} },
};

export const WithAction: Story = {
  args: {
    variant: "agent",
    title: "Maintenance agent · this week",
    children: "Resolved 7 requests before a vendor was needed.",
    action: (
      <Button size="sm" variant="secondary">
        See which
      </Button>
    ),
  },
};

export const TitleOnly: Story = {
  args: { variant: "success", title: "Saved as draft", children: undefined },
};
