import { Shield, Radar, Settings, Target, Users, BarChart3, Map, AlertTriangle } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

interface AppSidebarProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

const navigationItems = [
  {
    title: "Command Center",
    url: "/command",
    icon: Shield,
    badge: null,
  },
  {
    title: "Live Operations",
    url: "/operations",
    icon: Radar,
    badge: "ACTIVE",
  },
  {
    title: "Fleet Management",
    url: "/fleet",
    icon: Users,
    badge: "24",
  },
  {
    title: "Threat Assessment",
    url: "/threats",
    icon: AlertTriangle,
    badge: "3",
  },
  {
    title: "Mission Planning",
    url: "/missions",
    icon: Target,
    badge: null,
  },
  {
    title: "Tactical Map",
    url: "/map",
    icon: Map,
    badge: null,
  },
];

const analyticsItems = [
  {
    title: "Performance Analytics",
    url: "/analytics",
    icon: BarChart3,
    badge: null,
  },
  {
    title: "System Configuration",
    url: "/settings",
    icon: Settings,
    badge: null,
  },
];

export default function AppSidebar({ activeSection = "/command", onSectionChange }: AppSidebarProps) {
  const handleItemClick = (url: string, title: string) => {
    console.log(`Navigating to: ${title} (${url})`);
    onSectionChange?.(url);
  };

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-semibold text-sm">AEGIS Defense</h2>
            <p className="text-xs text-muted-foreground">Command System</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Operations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                    className={activeSection === item.url ? "bg-sidebar-accent" : ""}
                  >
                    <button 
                      onClick={() => handleItemClick(item.url, item.title)}
                      className="w-full flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </div>
                      {item.badge && (
                        <Badge 
                          variant={item.badge === "ACTIVE" ? "default" : "secondary"} 
                          className="text-xs"
                          data-testid={`badge-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>System</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {analyticsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                    className={activeSection === item.url ? "bg-sidebar-accent" : ""}
                  >
                    <button 
                      onClick={() => handleItemClick(item.url, item.title)}
                      className="w-full flex items-center gap-3"
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="text-xs text-muted-foreground">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>System Operational</span>
          </div>
          <div>CLASSIFIED - TOP SECRET</div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}