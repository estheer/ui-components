import type { Meta, StoryObj } from "@storybook/react-vite";
import { GridCanvas } from "./GridCanvas";
import { IsoBox } from "../IsoBox";

const meta = {
  title: "Data display/GridCanvas",
  component: GridCanvas,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  argTypes: {
    inset: { control: "inline-radio", options: ["none", "sm", "md", "lg"] },
    rounded: { control: "boolean" },
    fade: { control: "boolean" },
  },
} satisfies Meta<typeof GridCanvas>;

export default meta;
type Story = StoryObj<typeof meta>;

const Row = () => (
  <div className="flex items-end gap-4">
    {[5, 2, 9, 1, 7].map((n) => (
      <IsoBox key={n}>{n}</IsoBox>
    ))}
  </div>
);

export const Default: Story = { args: { children: <Row /> } };

export const Insets: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["none", "sm", "md", "lg"] as const).map((inset) => (
        <GridCanvas key={inset} inset={inset}>
          <Row />
        </GridCanvas>
      ))}
    </div>
  ),
};

/** Softens the edge so the grid does not collide with the surrounding frame. */
export const Faded: Story = { args: { fade: true, children: <Row /> } };
