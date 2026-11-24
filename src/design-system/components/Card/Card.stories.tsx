import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./Card";

const meta = {
  title: "Data display/Card",
  component: Card,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    className: { control: "text", description: "Clases extra (se fusionan con `cn()`)." },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Case details</CardTitle>
        <CardDescription>Opened today at 8:12 AM by Jordan Lee</CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="divide-y divide-border">
          {[
            ["Category", "Plumbing"],
            ["Fix by", "Fri, Oct 16"],
            ["Q4 budget left", "$2,400 of $3,000"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between py-2">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
      <CardFooter>
        <span>Source: Rentvine #88213</span>
        <Button size="sm" variant="outline">
          View case
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const HeaderAndContentOnly: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Requests by category</CardTitle>
          <Badge variant="neutral">October · 96 total</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">31% of requests were plumbing.</p>
      </CardContent>
    </Card>
  ),
};

export const ContentOnly: Story = {
  render: (args) => (
    <Card {...args}>
      <CardContent className="py-5">Simple surface with the default radius and shadow.</CardContent>
    </Card>
  ),
};
