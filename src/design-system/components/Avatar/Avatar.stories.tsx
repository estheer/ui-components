import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar, AvatarGroup } from "./Avatar";

// Imagen de prueba autocontenida (SVG en data URI), para no depender de la red.
const photo =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#b9a8f0"/><circle cx="32" cy="25" r="11" fill="#4a2fa0"/><path d="M10 64c2-16 14-22 22-22s20 6 22 22z" fill="#4a2fa0"/></svg>`,
  );

const meta = {
  title: "Data display/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: { name: "Amara Okafor", size: "md", variant: "person" },
  argTypes: {
    name: { control: "text", description: "Nombre accesible e iniciales de reserva." },
    src: { control: "text" },
    size: { control: "inline-radio", options: ["xs", "sm", "md", "lg", "xl"] },
    variant: { control: "inline-radio", options: ["person", "agent"] },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithPhoto: Story = { args: { src: photo } };

/** Sin `src`, o si la imagen falla, se muestran las iniciales. */
export const Initials: Story = {
  args: { name: "Daniel Ortiz" },
};

export const BrokenImage: Story = {
  args: { src: "https://invalid.example/missing.png", name: "Dana Whitaker" },
};

/** El agente de IA tiene identidad propia: degradado índigo e icono ✦. */
export const Agent: Story = {
  args: { variant: "agent", name: "Maintenance agent" },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <div key={size} className="flex flex-col items-center gap-2">
          <Avatar size={size} name="Amara Okafor" src={photo} />
          <Avatar size={size} name="Daniel Ortiz" />
          <Avatar size={size} name="Maintenance agent" variant="agent" />
          <span className="text-xs text-muted-foreground">{size}</span>
        </div>
      ))}
    </div>
  ),
};

/** Pila solapada, como "4 agents running". */
export const Group: Story = {
  render: () => (
    <AvatarGroup size="md">
      <Avatar name="Maintenance agent" variant="agent" />
      <Avatar name="Leasing agent" variant="agent" />
      <Avatar name="Amara Okafor" src={photo} />
      <Avatar name="Daniel Ortiz" />
    </AvatarGroup>
  ),
};

export const GroupWithOverflow: Story = {
  render: () => (
    <AvatarGroup size="sm" max={3}>
      <Avatar name="Amara Okafor" src={photo} />
      <Avatar name="Daniel Ortiz" />
      <Avatar name="Jordan Lee" />
      <Avatar name="Dana Whitaker" />
      <Avatar name="Sam Rivera" />
    </AvatarGroup>
  ),
};

/** Patrón de fila: avatar + nombre + rol. */
export const WithText: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar name="Dana Whitaker" size="lg" />
      <div className="flex flex-col">
        <span className="text-base font-medium">Dana Whitaker</span>
        <span className="text-xs text-muted-foreground">Portfolio manager</span>
      </div>
    </div>
  ),
};
