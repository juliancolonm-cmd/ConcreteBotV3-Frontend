import {
  BarChart3,
  BookOpen,
  HardHat,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react"

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
}

export const MAIN_NAV: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/projects", label: "Projects", icon: HardHat },
  { to: "/chat", label: "Chat", icon: MessageSquare },
  { to: "/knowledge", label: "Knowledge Library", icon: BookOpen },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/contractors", label: "Preferred Contractors", icon: Users },
  { to: "/settings", label: "Settings", icon: Settings },
]
