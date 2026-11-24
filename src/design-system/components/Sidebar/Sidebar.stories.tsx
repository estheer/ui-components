import type { Meta, StoryObj } from "@storybook/react-vite";
import { Building2, CircleCheck, LayoutGrid, Users, Wrench } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../DropdownMenu";
import { AppSidebar } from "../../examples/AppSidebar";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarWorkspace,
} from "./Sidebar";

const meta = {
  title: "Navigation/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", docs: { story: { inline: false, iframeHeight: 780 } } },
  decorators: [
    (Story) => (
      <div className="flex h-screen overflow-hidden bg-background">
        <Story />
        <main className="flex-1 p-8">
          <h1 className="text-xl font-medium tracking-tight">Maintenance</h1>
          <p className="text-base text-muted-foreground">23 open · 4 at SLA risk · 86% on time this month</p>
        </main>
      </div>
    ),
  ],
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

const logo = (
  <span aria-hidden="true" className="block size-8 rounded-md bg-linear-to-br from-primary-subtle to-primary" />
);

/** La barra lateral de las referencias, con navegación interactiva (ver `examples/AppSidebar.tsx`). */
export const Default: Story = {
  render: () => <AppSidebar />,
};

/** El selector de espacio de trabajo es un botón: úsalo como disparador de un `DropdownMenu`. */
export const WorkspaceSwitcher: Story = {
  render: () => (
    <Sidebar>
      <SidebarHeader>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarWorkspace name="Atrium" description="Atrium Property Group" logo={logo} />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-60">
            <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
            <DropdownMenuItem>Atrium Property Group</DropdownMenuItem>
            <DropdownMenuItem>Northgate Holdings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Create workspace</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup label="Workspace">
          <SidebarItem icon={<LayoutGrid />} active>
            Today
          </SidebarItem>
          <SidebarItem icon={<Wrench />}>Maintenance</SidebarItem>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  ),
};

/** Estados del ítem: normal, activo, con contador (tres tonos), sin icono y texto largo. */
export const ItemStates: Story = {
  render: () => (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup label="States">
          <SidebarItem icon={<LayoutGrid />}>Default</SidebarItem>
          <SidebarItem icon={<LayoutGrid />} active>
            Active
          </SidebarItem>
          <SidebarItem icon={<CircleCheck />} badge={6} badgeTone="primary">
            Primary badge
          </SidebarItem>
          <SidebarItem icon={<Wrench />} badge={4} badgeTone="warning">
            Warning badge
          </SidebarItem>
          <SidebarItem icon={<Users />} badge={12} badgeTone="neutral">
            Neutral badge
          </SidebarItem>
          <SidebarItem>Without icon</SidebarItem>
          <SidebarItem icon={<Building2 />} badge={128}>
            A very long property name that gets truncated
          </SidebarItem>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  ),
};

/** Con `href` es un enlace; con `asChild`, tu `Link` del router recibe los estilos. */
export const AsLink: Story = {
  render: () => (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup label="Links">
          <SidebarItem href="#today" icon={<LayoutGrid />} active>
            Plain anchor
          </SidebarItem>
          <SidebarItem asChild icon={<Wrench />} badge={4} badgeTone="warning">
            <a href="#maintenance">Custom link (asChild)</a>
          </SidebarItem>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  ),
};
