import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Plane, 
  Battery, 
  Wifi, 
  Target, 
  MapPin, 
  MoreVertical,
  Play,
  Pause,
  RotateCcw
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface DroneStatus {
  id: string;
  callsign: string;
  type: "INTERCEPTOR" | "PATROL" | "RECON";
  status: "ACTIVE" | "STANDBY" | "ENGAGED" | "RETURNING" | "OFFLINE";
  position: { x: number; y: number; z: number };
  battery: number;
  signal: number;
  mission?: string;
  target?: string;
  weaponStatus: "ARMED" | "DISARMED" | "FIRED";
}

interface DroneCardProps {
  drone: DroneStatus;
  isSelected?: boolean;
  onSelect?: (droneId: string) => void;
  onCommand?: (droneId: string, command: string) => void;
}

export default function DroneCard({ drone, isSelected, onSelect, onCommand }: DroneCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE": return "text-green-500";
      case "ENGAGED": return "text-red-500";
      case "RETURNING": return "text-yellow-500";
      case "OFFLINE": return "text-gray-500";
      default: return "text-blue-500";
    }
  };

  const getTypeIcon = (type: string) => {
    return Plane; // Using same icon for simplicity, could differentiate
  };

  const TypeIcon = getTypeIcon(drone.type);

  const handleSelect = () => {
    console.log(`Drone ${drone.callsign} selected`);
    onSelect?.(drone.id);
  };

  const handleCommand = (command: string) => {
    console.log(`Command ${command} sent to drone ${drone.callsign}`);
    onCommand?.(drone.id, command);
  };

  return (
    <Card 
      className={`cursor-pointer hover-elevate transition-all ${
        isSelected ? "ring-2 ring-primary border-primary" : ""
      }`}
      onClick={handleSelect}
      data-testid={`card-drone-${drone.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center`}>
              <TypeIcon className="w-4 h-4 text-primary" />
            </div>
            <div>
              <CardTitle className="text-sm font-mono">{drone.callsign}</CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline" className="text-xs">{drone.type}</Badge>
                <span className={`text-xs font-mono ${getStatusColor(drone.status)}`} data-testid={`status-${drone.id}`}>
                  {drone.status}
                </span>
              </div>
            </div>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-6 w-6"
                onClick={(e) => e.stopPropagation()}
                data-testid={`menu-drone-${drone.id}`}
              >
                <MoreVertical className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleCommand("RTB")}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Return to Base
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleCommand("HOLD")}>
                <Pause className="w-4 h-4 mr-2" />
                Hold Position
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleCommand("RESUME")}>
                <Play className="w-4 h-4 mr-2" />
                Resume Mission
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Status Indicators */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <Battery className="w-3 h-3 text-muted-foreground" />
            <Progress value={drone.battery} className="flex-1 h-2" />
            <span className="text-xs font-mono text-muted-foreground" data-testid={`battery-${drone.id}`}>
              {drone.battery}%
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <Wifi className="w-3 h-3 text-muted-foreground" />
            <Progress value={drone.signal} className="flex-1 h-2" />
            <span className="text-xs font-mono text-muted-foreground" data-testid={`signal-${drone.id}`}>
              {drone.signal}%
            </span>
          </div>
        </div>

        {/* Position */}
        <div className="flex items-center gap-2 text-xs">
          <MapPin className="w-3 h-3 text-muted-foreground" />
          <span className="font-mono text-muted-foreground" data-testid={`position-${drone.id}`}>
            {drone.position.x.toFixed(1)}, {drone.position.y.toFixed(1)}, {drone.position.z.toFixed(0)}m
          </span>
        </div>

        {/* Mission Info */}
        {drone.mission && (
          <div className="flex items-center gap-2 text-xs">
            <Target className="w-3 h-3 text-muted-foreground" />
            <span className="text-muted-foreground" data-testid={`mission-${drone.id}`}>
              {drone.mission}
            </span>
          </div>
        )}

        {/* Weapon Status */}
        <div className="flex items-center justify-between">
          <Badge 
            variant={drone.weaponStatus === "ARMED" ? "destructive" : "secondary"}
            className="text-xs"
            data-testid={`weapon-status-${drone.id}`}
          >
            {drone.weaponStatus}
          </Badge>
          
          {drone.target && (
            <div className="text-xs text-destructive font-mono" data-testid={`target-${drone.id}`}>
              TGT: {drone.target}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}