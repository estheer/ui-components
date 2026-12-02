import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PlaybackControls } from "./PlaybackControls";

const meta = {
  title: "Actions/PlaybackControls",
  component: PlaybackControls,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    playing: false,
    onToggle: () => {},
    onPrev: () => {},
    onNext: () => {},
  },
} satisfies Meta<typeof PlaybackControls>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Playing: Story = { args: { playing: true } };

export const WithJumpsAndSpeed: Story = {
  render: function WithJumpsAndSpeed(args) {
    const [playing, setPlaying] = React.useState(false);
    const [speed, setSpeed] = React.useState(1);
    return (
      <PlaybackControls
        {...args}
        playing={playing}
        onToggle={() => setPlaying((p) => !p)}
        onFirst={() => {}}
        onLast={() => {}}
        speeds={[0.5, 1, 2, 4]}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    );
  },
};

/** At the start, the backward controls are unavailable. */
export const AtStart: Story = {
  args: { atStart: true, onFirst: () => {}, onLast: () => {} },
};

export const AtEnd: Story = {
  args: { atEnd: true, onFirst: () => {}, onLast: () => {} },
};
