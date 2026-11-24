import type { Meta, StoryObj } from "@storybook/react-vite";
import { List, Rows3 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";

const meta = {
  title: "Navigation/Tabs",
  component: TabsList,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["chips", "segmented"],
      description: "`chips`: filtros de lista · `segmented`: cambio de vista.",
    },
  },
} satisfies Meta<typeof TabsList>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Filtros de lista con contador, como "Open 23" en el dashboard. */
export const Chips: Story = {
  args: { variant: "chips" },
  render: (args) => (
    <Tabs defaultValue="open">
      <TabsList {...args} aria-label="Work order status">
        <TabsTrigger value="open" count={23}>Open</TabsTrigger>
        <TabsTrigger value="vendor" count={6}>Waiting on vendor</TabsTrigger>
        <TabsTrigger value="owner" count={2}>Waiting on owner</TabsTrigger>
        <TabsTrigger value="scheduled" count={8}>Scheduled</TabsTrigger>
        <TabsTrigger value="done" count={31} disabled>Done this week</TabsTrigger>
      </TabsList>
      <TabsContent value="open">23 open work orders.</TabsContent>
      <TabsContent value="vendor">6 work orders waiting on a vendor.</TabsContent>
      <TabsContent value="owner">2 work orders waiting on an owner.</TabsContent>
      <TabsContent value="scheduled">8 scheduled work orders.</TabsContent>
    </Tabs>
  ),
};

/** Pista continua con pastilla elevada. Para cambiar entre vistas del mismo contenido. */
export const Segmented: Story = {
  args: { variant: "segmented" },
  render: (args) => (
    <Tabs defaultValue="list" className="w-80">
      <TabsList {...args} aria-label="View">
        <TabsTrigger value="list" icon={<List />}>List</TabsTrigger>
        <TabsTrigger value="board" icon={<Rows3 />}>Board</TabsTrigger>
      </TabsList>
      <TabsContent value="list">Work orders as a list.</TabsContent>
      <TabsContent value="board">Work orders grouped by status.</TabsContent>
    </Tabs>
  ),
};

export const SegmentedThreeOptions: Story = {
  args: { variant: "segmented" },
  render: (args) => (
    <Tabs defaultValue="week" className="w-96">
      <TabsList {...args} aria-label="Period">
        <TabsTrigger value="day">Today</TabsTrigger>
        <TabsTrigger value="week">This week</TabsTrigger>
        <TabsTrigger value="month">This month</TabsTrigger>
      </TabsList>
      <TabsContent value="day">Today.</TabsContent>
      <TabsContent value="week">This week.</TabsContent>
      <TabsContent value="month">This month.</TabsContent>
    </Tabs>
  ),
};
