import type { Meta, StoryObj } from "@storybook/react-vite";
import { IsoBox } from "./IsoBox";

const meta = {
  title: "Data display/IsoBox",
  component: IsoBox,
  tags: ["autodocs"],
  parameters: {
    backgrounds: { value: "canvas" },
    docs: {
      description: {
        component:
          "Flat box with an isometric extrusion. Colour comes from --iso-fill / --iso-edge / --iso-fg, so a consumer can bring its own palette; the side faces are derived from the fill.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    striped: { control: "boolean" },
    dashed: { control: "boolean" },
    flat: { control: "boolean" },
  },
  args: { children: "42", size: "md" },
} satisfies Meta<typeof IsoBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-6">
      <IsoBox size="sm">7</IsoBox>
      <IsoBox size="md">42</IsoBox>
      <IsoBox size="lg">128</IsoBox>
    </div>
  ),
};

/** The three variables a consumer sets to bring its own palette. */
export const CustomPalette: Story = {
  render: () => (
    <div className="flex items-end gap-6">
      <IsoBox caption="default">1</IsoBox>
      <IsoBox
        caption="primary"
        style={
          {
            "--iso-fill": "var(--color-primary)",
            "--iso-edge": "var(--color-primary-active)",
            "--iso-fg": "var(--color-primary-foreground)",
          } as React.CSSProperties
        }
      >
        2
      </IsoBox>
      <IsoBox
        caption="success"
        style={
          {
            "--iso-fill": "var(--color-success-subtle)",
            "--iso-edge": "var(--color-success)",
            "--iso-fg": "var(--color-success-foreground)",
          } as React.CSSProperties
        }
      >
        3
      </IsoBox>
      <IsoBox
        caption="warning"
        style={
          {
            "--iso-fill": "var(--color-warning-subtle)",
            "--iso-edge": "var(--color-warning)",
            "--iso-fg": "var(--color-warning-foreground)",
          } as React.CSSProperties
        }
      >
        4
      </IsoBox>
    </div>
  ),
};

export const Modifiers: Story = {
  render: () => (
    <div className="flex items-end gap-6">
      <IsoBox caption="striped" striped size="lg">
        pivot
      </IsoBox>
      <IsoBox caption="dashed" dashed size="lg">
        —
      </IsoBox>
      <IsoBox caption="flat" flat size="lg">
        9
      </IsoBox>
    </div>
  ),
};

export const WithCaptionAndFootnote: Story = {
  args: { caption: "a[3]", footnote: "3" },
};
