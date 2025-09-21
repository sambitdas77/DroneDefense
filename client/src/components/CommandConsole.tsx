import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Power, 
  AlertTriangle, 
  Shield, 
  Target,
  RotateCcw,
  Pause,
  Play,
  StopCircle
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface CommandConsoleProps {
  systemStatus: "OPERATIONAL" | "ALERT" | "OFFLINE";
  onEmergencyStop: () => void;
  onAllDefend: () => void;
  onAllRTB: () => void;
  onSystemRestart: () => void;
}

export default function CommandConsole({
  systemStatus,
  onEmergencyStop,
  onAllDefend,
  onAllRTB,
  onSystemRestart
}: CommandConsoleProps) {
  const [lastCommand, setLastCommand] = useState<string | null>(null);

  const executeCommand = (command: string, action: () => void) => {
    console.log(`Executing command: ${command}`);
    setLastCommand(command);
    action();
    
    // Clear the last command after 3 seconds
    setTimeout(() => setLastCommand(null), 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "OPERATIONAL": return "text-green-500";
      case "ALERT": return "text-yellow-500"; 
      case "OFFLINE": return "text-red-500";
      default: return "text-gray-500";
    }
  };

  const emergencyCommands = [
    {
      id: "emergency-stop",
      label: "EMERGENCY STOP",
      description: "Halt all drone operations immediately",
      icon: StopCircle,
      variant: "destructive" as const,
      action: () => executeCommand("EMERGENCY_STOP", onEmergencyStop),
      requiresConfirm: true
    },
    {
      id: "all-defend", 
      label: "ALL DEFEND",
      description: "Switch all drones to defensive positions",
      icon: Shield,
      variant: "default" as const,
      action: () => executeCommand("ALL_DEFEND", onAllDefend),
      requiresConfirm: false
    },
    {
      id: "all-rtb",
      label: "ALL RTB", 
      description: "Return all drones to base",
      icon: RotateCcw,
      variant: "outline" as const,
      action: () => executeCommand("ALL_RTB", onAllRTB),
      requiresConfirm: true
    }
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Command Console
          </CardTitle>
          
          <div className="flex items-center gap-2">
            <Badge 
              variant={systemStatus === "OPERATIONAL" ? "default" : "destructive"}
              className={getStatusColor(systemStatus)}
              data-testid="badge-system-status"
            >
              {systemStatus}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Last Command Indicator */}
        {lastCommand && (
          <div className="p-3 bg-primary/10 rounded-lg border border-primary/20" data-testid="last-command">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span className="text-sm font-mono text-primary">
                COMMAND EXECUTED: {lastCommand}
              </span>
            </div>
          </div>
        )}

        {/* Emergency Commands */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground">Emergency Commands</h4>
          
          <div className="grid grid-cols-1 gap-3">
            {emergencyCommands.map((command) => {
              const IconComponent = command.icon;
              
              if (command.requiresConfirm) {
                return (
                  <AlertDialog key={command.id}>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant={command.variant}
                        className="w-full justify-start h-auto p-4"
                        data-testid={`button-${command.id}`}
                      >
                        <div className="flex items-center gap-3">
                          <IconComponent className="w-5 h-5 flex-shrink-0" />
                          <div className="text-left min-w-0 flex-1">
                            <div className="font-semibold">{command.label}</div>
                            <div className="text-xs opacity-80 whitespace-normal leading-tight">{command.description}</div>
                          </div>
                        </div>
                      </Button>
                    </AlertDialogTrigger>
                    
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-destructive" />
                          Confirm Command: {command.label}
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          {command.description}. This action cannot be undone and will affect all active drones.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      
                      <AlertDialogFooter>
                        <AlertDialogCancel data-testid={`cancel-${command.id}`}>
                          Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction 
                          onClick={command.action}
                          className="bg-destructive text-destructive-foreground"
                          data-testid={`confirm-${command.id}`}
                        >
                          Execute Command
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                );
              } else {
                return (
                  <Button
                    key={command.id}
                    variant={command.variant}
                    onClick={command.action}
                    className="w-full justify-start h-auto p-4"
                    data-testid={`button-${command.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <IconComponent className="w-5 h-5 flex-shrink-0" />
                      <div className="text-left min-w-0 flex-1">
                        <div className="font-semibold">{command.label}</div>
                        <div className="text-xs opacity-80 whitespace-normal leading-tight">{command.description}</div>
                      </div>
                    </div>
                  </Button>
                );
              }
            })}
          </div>
        </div>

        {/* System Commands */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground">System Commands</h4>
          
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start h-auto p-4"
                disabled={systemStatus === "OFFLINE"}
                data-testid="button-system-restart"
              >
                <div className="flex items-center gap-3">
                  <Power className="w-5 h-5 flex-shrink-0" />
                  <div className="text-left min-w-0 flex-1">
                    <div className="font-semibold">SYSTEM RESTART</div>
                    <div className="text-xs opacity-80 whitespace-normal leading-tight">Restart command and control systems</div>
                  </div>
                </div>
              </Button>
            </AlertDialogTrigger>
            
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle className="flex items-center gap-2">
                  <Power className="w-5 h-5 text-destructive" />
                  System Restart Required
                </AlertDialogTitle>
                <AlertDialogDescription>
                  This will restart all command and control systems. All active operations will be suspended during the restart process (approximately 30 seconds).
                </AlertDialogDescription>
              </AlertDialogHeader>
              
              <AlertDialogFooter>
                <AlertDialogCancel data-testid="cancel-system-restart">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction 
                  onClick={() => executeCommand("SYSTEM_RESTART", onSystemRestart)}
                  className="bg-destructive text-destructive-foreground"
                  data-testid="confirm-system-restart"
                >
                  Restart System
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        {/* Quick Status */}
        <div className="pt-3 border-t border-border">
          <div className="text-xs text-muted-foreground space-y-1">
            <div>All commands logged and audited</div>
            <div>Operator authorization: LTCOL S.CHEN</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}