import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CodeBlock } from "./CodeBlock";

const BUBBLE = [
  "for i = 0 to n - 2",
  "  swapped = false",
  "  for j = 0 to n - i - 2",
  "    if a[j] > a[j + 1]",
  "      swap a[j] and a[j + 1]",
  "      swapped = true",
  "  if not swapped",
  "    stop",
];

const meta = {
  title: "Data display/CodeBlock",
  component: CodeBlock,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    backgrounds: { value: "app" },
    docs: {
      description: {
        component:
          "Dark pseudocode panel with line numbers and a highlighted current line. Pair it with a step-by-step animation: pass the executing line through `highlight` and the panel marks it and keeps it in view.",
      },
    },
  },
  args: { lines: BUBBLE, highlight: 4 },
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A step can span more than one line, e.g. a test and its consequence. */
export const MultipleLines: Story = { args: { highlight: [5, 6] } };

export const WithTitleAndFooter: Story = {
  args: {
    title: "Bubble sort · pseudocode",
    footer: <p className="text-xs text-code-gutter">Step 12 of 32</p>,
  },
};

export const NoHighlight: Story = { args: { highlight: undefined } };

export const WithoutLineNumbers: Story = { args: { hideLineNumbers: true } };

/** Steps through the listing, as the visualizer does. */
export const Stepping: Story = {
  render: function Stepping(args) {
    const [line, setLine] = React.useState(1);
    React.useEffect(() => {
      const id = setInterval(() => setLine((n) => (n % BUBBLE.length) + 1), 900);
      return () => clearInterval(id);
    }, []);
    return <CodeBlock {...args} highlight={line} title="Running" />;
  },
};

/** Scrolls, to show that the highlighted line is kept in view. */
export const Scrolling: Story = {
  args: {
    lines: [...BUBBLE, ...BUBBLE, ...BUBBLE],
    highlight: 18,
    className: "h-48",
  },
};
