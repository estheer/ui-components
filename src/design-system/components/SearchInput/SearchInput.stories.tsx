import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchInput } from "./SearchInput";

const meta = {
  title: "Forms/SearchInput",
  component: SearchInput,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  args: { placeholder: "Search work orders", "aria-label": "Search work orders", disabled: false },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md"] },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithValue: Story = { args: { defaultValue: "leak" } };

export const Small: Story = { args: { size: "sm" } };

export const Disabled: Story = { args: { disabled: true, defaultValue: "leak" } };

/** Controlado: el padre decide qué hacer con el texto. */
export const Controlled: Story = {
  render: (args) => {
    const [query, setQuery] = React.useState("");
    return (
      <div className="flex flex-col gap-2">
        <SearchInput {...args} value={query} onValueChange={setQuery} />
        <p className="text-xs text-muted-foreground" aria-live="polite">
          {query ? `Searching for “${query}”` : "Type to search. Press Escape to clear."}
        </p>
      </div>
    );
  },
};
