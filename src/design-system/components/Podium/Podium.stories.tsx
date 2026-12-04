import type { Meta, StoryObj } from "@storybook/react-vite";
import { Podium } from "./Podium";

const meta = {
  title: "Data display/Podium",
  component: Podium,
  tags: ["autodocs"],
  args: {
    placeLabel: (place) => `Place ${place}`,
    youLabel: "you",
    items: [
      { key: "a", name: "Marta Ríos", value: "112 pts", detail: "14 solved" },
      { key: "b", name: "Hugo Salas", value: "104 pts", detail: "13 solved" },
      { key: "c", name: "Noa Beltrán", value: "96 pts", detail: "12 solved", highlight: true },
    ],
  },
  decorators: [(Story) => <div className="max-w-xl p-6"><Story /></div>],
} satisfies Meta<typeof Podium>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Con pocas personas puntuando, el podio se adapta: nunca deja huecos vacíos. */
export const TwoPeople: Story = {
  args: {
    items: [
      { key: "a", name: "Marta Ríos", value: "112 pts" },
      { key: "b", name: "Hugo Salas", value: "104 pts" },
    ],
  },
};

export const OnePerson: Story = {
  args: { items: [{ key: "a", name: "Marta Ríos", value: "112 pts" }] },
};
