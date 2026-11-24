import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import { Button } from "./Button";

const variants = ["primary", "secondary", "outline", "ghost", "destructive"] as const;
const sizes = ["sm", "md", "lg"] as const;

const meta = {
  title: "Actions/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "Create work order", variant: "primary", size: "md", disabled: false },
  argTypes: {
    variant: {
      control: "select",
      options: variants,
      description: "Jerarquía visual de la acción.",
    },
    size: { control: "inline-radio", options: sizes },
    disabled: { control: "boolean" },
    asChild: { control: false, description: "Renderiza el hijo con los estilos del botón." },
    onClick: { action: "clicked" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Usa los controles para explorar variante, tamaño y disabled. */
export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((v) => (
        <Button key={v} {...args} variant={v}>
          {v}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      {sizes.map((s) => (
        <Button key={s} {...args} size={s}>
          Size {s}
        </Button>
      ))}
    </div>
  ),
};

/**
 * Los estados interactivos se fuerzan con clases para poder verlos a la vez.
 * En uso real los aplican `:hover`, `:focus-visible`, `:active` y `:disabled`.
 */
export const States: Story = {
  render: () => {
    const forced: Record<(typeof variants)[number], { hover: string; active: string }> = {
      primary: { hover: "bg-primary-hover", active: "bg-primary-active" },
      secondary: { hover: "bg-primary-subtle", active: "bg-primary-subtle-hover" },
      outline: { hover: "bg-primary-subtle", active: "bg-primary-subtle-hover" },
      ghost: { hover: "bg-primary-subtle", active: "bg-primary-subtle-hover" },
      destructive: { hover: "bg-destructive-hover", active: "bg-destructive-active" },
    };
    return (
      <div className="grid grid-cols-[auto_repeat(5,auto)] items-center gap-x-4 gap-y-3 text-sm">
        <span />
        {["default", "hover", "focus", "active", "disabled"].map((s) => (
          <span key={s} className="text-xs text-muted-foreground">
            {s}
          </span>
        ))}
        {variants.map((v) => (
          <div key={v} className="contents">
            <span className="text-xs font-medium text-muted-foreground">{v}</span>
            <Button variant={v}>Label</Button>
            <Button variant={v} className={forced[v].hover}>
              Label
            </Button>
            <Button variant={v} className="outline-2 outline-offset-2 outline-primary">
              Label
            </Button>
            <Button variant={v} className={forced[v].active}>
              Label
            </Button>
            <Button variant={v} disabled>
              Label
            </Button>
          </div>
        ))}
      </div>
    );
  },
  parameters: { layout: "padded" },
};

export const WithIcons: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args}>
        <Plus /> New work order
      </Button>
      <Button {...args} variant="outline">
        See which <ArrowRight />
      </Button>
      <Button {...args} variant="destructive">
        <Trash2 /> Delete draft
      </Button>
    </div>
  ),
};

export const AsLink: Story = {
  args: { asChild: true },
  render: (args) => (
    <Button {...args} variant="outline">
      <a href="#cases">View all cases</a>
    </Button>
  ),
};
