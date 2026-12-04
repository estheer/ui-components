import type { Meta, StoryObj } from "@storybook/react-vite";
import { StandingCard, StandingStat } from "./StandingCard";
import { TrendIndicator } from "../TrendIndicator";

const meta = {
  title: "Data display/StandingCard",
  component: StandingCard,
  tags: ["autodocs"],
  args: {
    name: "Lucía Prada",
    eyebrow: "Your position",
    place: 5,
    placeLabel: "5th",
    outOf: "of 10",
  },
  decorators: [(Story) => <div className="max-w-2xl p-6"><Story /></div>],
} satisfies Meta<typeof StandingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <StandingCard
      {...args}
      aside={<TrendIndicator delta={3} label={(d) => `Up ${d} places this week`} />}
    >
      <StandingStat label="Points" value="80 / 120" percent={67} />
      <StandingStat label="Required" value="6 of 8" percent={75} />
    </StandingCard>
  ),
};

/** Quien aún no ha resuelto nada no está en la clasificación: se le anima, no se le pone un 0.º. */
export const NotRankedYet: Story = {
  args: {
    place: null,
    emptyTitle: "You're not on the board yet",
    emptyDescription: "Solve an exercise and you'll appear.",
  },
};
