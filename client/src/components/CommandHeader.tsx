import { useState } from "react";
import { Bell, User, ChevronDown, Power, Wifi, Battery } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ThemeToggle from "./ThemeToggle";

interface CommandHeaderProps {
  missionStatus?: "STANDBY" | "ACTIVE" | "ALERT" | "OFFLINE";
  activeThreats?: number;
  onLogout?: () => void;
  user?: {
    name: string;
    email: string;
    avatar?: string;
    rank?: string;
  };
}

export default function CommandHeader({ 
  missionStatus = "STANDBY", 
  activeThreats = 0,
  onLogout,
  user = {
    name: "Commander Sarah Chen",
    email: "s.chen@defense.mil",
    rank: "LT COL"
  }
}: CommandHeaderProps) {
  const [notifications] = useState(3);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE": return "bg-green-500";
      case "ALERT": return "bg-red-500 animate-pulse";
      case "OFFLINE": return "bg-gray-500";
      default: return "bg-yellow-500";
    }
  };

  const handleLogout = () => {
    console.log("Logout triggered");
    onLogout?.();
  };

  return (
    <header className="flex items-center justify-between p-4 border-b bg-card/50 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <SidebarTrigger data-testid="button-sidebar-toggle" />
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${getStatusColor(missionStatus)}`}></div>
            <span className="font-mono text-sm font-medium" data-testid="text-mission-status">
              {missionStatus}
            </span>
          </div>
          
          {activeThreats > 0 && (
            <Badge variant="destructive" data-testid="badge-threats">
              {activeThreats} THREATS
            </Badge>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* System Status Indicators */}
        <div className="hidden md:flex items-center gap-2 mr-4">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Wifi className="w-3 h-3 text-green-500" />
            <span>LINK</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Battery className="w-3 h-3 text-green-500" />
            <span>PWR</span>
          </div>
        </div>

        {/* Notifications */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative hover-elevate"
          data-testid="button-notifications"
        >
          <Bell className="w-4 h-4" />
          {notifications > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 w-5 h-5 p-0 text-xs flex items-center justify-center"
              data-testid="badge-notification-count"
            >
              {notifications}
            </Badge>
          )}
        </Button>

        <ThemeToggle />

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="flex items-center gap-2 hover-elevate"
              data-testid="button-user-menu"
            >
              <Avatar className="w-6 h-6">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="text-xs">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:block text-left">
                <div className="text-sm font-medium">{user.rank}</div>
                <div className="text-xs text-muted-foreground">{user.name}</div>
              </div>
              <ChevronDown className="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>
          
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem data-testid="menu-profile">
              <User className="w-4 h-4 mr-2" />
              Profile Settings
            </DropdownMenuItem>
            <DropdownMenuItem data-testid="menu-preferences">
              <Bell className="w-4 h-4 mr-2" />
              Preferences
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={handleLogout}
              className="text-destructive"
              data-testid="menu-logout"
            >
              <Power className="w-4 h-4 mr-2" />
              Secure Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}