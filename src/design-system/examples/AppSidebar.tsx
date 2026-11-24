import * as React from "react";
import {
  Bot,
  Building2,
  CircleCheck,
  FolderOpen,
  KeyRound,
  LayoutGrid,
  MoreHorizontal,
  Settings,
  Users,
  Wrench,
} from "lucide-react";
import { Avatar, AvatarGroup } from "../components/Avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarWorkspace,
} from "../components/Sidebar";

/**
 * Barra lateral de las referencias, montada con las piezas del sistema.
 * Es un ejemplo (no forma parte de `index.ts`): sirve a las stories de Sidebar y del dashboard.
 */

const logo = (
  <span aria-hidden="true" className="block size-8 rounded-md bg-linear-to-br from-primary-subtle to-primary" />
);

const workspace = [
  { id: "today", label: "Today", icon: <LayoutGrid /> },
  { id: "approvals", label: "Approvals", icon: <CircleCheck />, badge: 6, tone: "primary" as const },
  { id: "cases", label: "Cases", icon: <FolderOpen /> },
  { id: "leasing", label: "Leasing", icon: <KeyRound /> },
  { id: "maintenance", label: "Maintenance", icon: <Wrench />, badge: 4, tone: "warning" as const },
  { id: "properties", label: "Properties", icon: <Building2 /> },
  { id: "owners", label: "Owners", icon: <Users /> },
];

const pinned = [
  { id: "riverside", label: "Riverside Commons", count: 12 },
  { id: "willow", label: "Willow Park", count: 96 },
  { id: "eastgate", label: "Eastgate Lofts", count: 64 },
];

function AgentStatus() {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2.5">
        <AvatarGroup size="sm">
          <Avatar name="Maintenance agent" variant="agent" />
          <Avatar name="Leasing agent" variant="agent" />
          <Avatar name="Approvals agent" variant="agent" />
        </AvatarGroup>
        <span className="text-sm font-medium">4 agents running</span>
      </div>
      <p className="text-xs text-white/70">Synced with Rentvine 2 min ago</p>
    </div>
  );
}

export function AppSidebar({ defaultActive = "maintenance" }: { defaultActive?: string }) {
  const [active, setActive] = React.useState(defaultActive);

  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarWorkspace name="Atrium" description="Atrium Property Group" logo={logo} />
      </SidebarHeader>
      <SidebarContent aria-label="Main">
        <SidebarGroup label="Workspace">
          {workspace.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              active={active === item.id}
              badge={item.badge}
              badgeTone={item.tone}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </SidebarItem>
          ))}
        </SidebarGroup>
        <SidebarGroup label="Configure">
          <SidebarItem icon={<Bot />} active={active === "agents"} onClick={() => setActive("agents")}>
            Agents and policies
          </SidebarItem>
          <SidebarItem icon={<Settings />} active={active === "settings"} onClick={() => setActive("settings")}>
            Settings
          </SidebarItem>
        </SidebarGroup>
        <SidebarGroup label="Pinned">
          {pinned.map((item) => (
            <SidebarItem
              key={item.id}
              icon={<Building2 />}
              badge={item.count}
              badgeTone="plain"
              active={active === item.id}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </SidebarItem>
          ))}
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="gap-2.5 rounded-lg bg-white/10 p-2.5">
        <AgentStatus />
        <div className="flex items-center gap-2.5 border-t border-white/15 pt-2.5">
          <Avatar name="Dana Whitaker" size="md" />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium">Dana Whitaker</span>
            <span className="truncate text-xs text-white/70">Portfolio manager</span>
          </div>
          <button
            type="button"
            aria-label="Account options"
            className="grid size-7 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <MoreHorizontal aria-hidden="true" className="size-4" />
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
