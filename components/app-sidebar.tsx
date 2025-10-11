"use client"
import { Activity, LayoutDashboard, Microchip, Github, Archive, Settings } from "lucide-react"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useUser } from "@/contexts/user-context"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useUser()

  const data = {
    user,
    navMain: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
        isActive: true,
        items: [
          { title: "Overview", url: "/dashboard" },
          { title: "Analytics", url: "/dashboard/analytics" },
        ],
      },
      {
        title: "Devices",
        url: "/dashboard/devices",
        icon: Microchip,
        isActive: true,
        items: [
          { title: "All Devices", url: "/dashboard/devices" },
          { title: "Add Device", url: "/dashboard/devices/add" },
        ],
      },
    ],
    navSecondary: [
      { title: "GitHub", url: "https://github.com/jmmarcuis", icon: Github },
      { title: "Documentation", url: "/dashboard/documentation", icon: Archive },
      { title: "Settings", url: "/dashboard/settings", icon: Settings },
    ],
  }

  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/dashboard">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Activity className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">ESP32 Monitor</span>
                  <span className="truncate text-xs">IoT Dashboard</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}