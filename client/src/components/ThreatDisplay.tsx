import { AlertTriangle, Target, Clock, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export interface ThreatInfo {
  id: string;
  type: "AIR_TO_AIR" | "GROUND_ATTACK" | "SURVEILLANCE";
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  position: { x: number; y: number; z: number };
  speed: number;
  heading: number;
  timeToTarget: number; // in seconds
  targetAsset?: string;
  assignedDefender?: string;
  isEngaged: boolean;
}

interface ThreatDisplayProps {
  threats: ThreatInfo[];
  onEngageThreat: (threatId: string) => void;
  onAssignDefender: (threatId: string) => void;
}

export default function ThreatDisplay({ threats, onEngageThreat, onAssignDefender }: ThreatDisplayProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "CRITICAL": return "bg-red-600 text-white";
      case "HIGH": return "bg-red-500 text-white";
      case "MEDIUM": return "bg-yellow-500 text-black";
      case "LOW": return "bg-green-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  const getTimeColor = (time: number) => {
    if (time < 10) return "text-red-500";
    if (time < 30) return "text-yellow-500";
    return "text-green-500";
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const sortedThreats = threats.sort((a, b) => {
    // Sort by severity and time to target
    const severityOrder = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
    return severityOrder[a.severity] - severityOrder[b.severity] || a.timeToTarget - b.timeToTarget;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-destructive" />
          Active Threats
          <Badge variant="destructive" data-testid="badge-threat-count">
            {threats.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {sortedThreats.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <AlertTriangle className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No active threats detected</p>
            <p className="text-sm">All sectors secure</p>
          </div>
        ) : (
          sortedThreats.map((threat) => (
            <Card key={threat.id} className="bg-card/50" data-testid={`threat-card-${threat.id}`}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Target className="w-4 h-4 text-destructive" />
                    <div>
                      <div className="font-mono text-sm font-medium">THREAT-{threat.id.toUpperCase()}</div>
                      <div className="text-xs text-muted-foreground">{threat.type}</div>
                    </div>
                  </div>
                  
                  <Badge 
                    className={`${getSeverityColor(threat.severity)} text-xs`}
                    data-testid={`severity-${threat.id}`}
                  >
                    {threat.severity}
                  </Badge>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-xs">
                    <MapPin className="w-3 h-3 text-muted-foreground" />
                    <span className="font-mono text-muted-foreground" data-testid={`position-${threat.id}`}>
                      {threat.position.x.toFixed(1)}, {threat.position.y.toFixed(1)}, {threat.position.z.toFixed(0)}m
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className={`font-mono ${getTimeColor(threat.timeToTarget)}`} data-testid={`time-to-target-${threat.id}`}>
                      ETA: {formatTime(threat.timeToTarget)}
                    </span>
                  </div>

                  {threat.targetAsset && (
                    <div className="text-xs">
                      <span className="text-muted-foreground">Target: </span>
                      <span className="font-mono text-destructive" data-testid={`target-asset-${threat.id}`}>
                        {threat.targetAsset}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Speed:</span>
                    <Progress value={(threat.speed / 200) * 100} className="flex-1 h-1" />
                    <span className="text-xs font-mono text-muted-foreground" data-testid={`speed-${threat.id}`}>
                      {threat.speed} km/h
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-xs">
                    {threat.isEngaged ? (
                      <Badge variant="destructive" data-testid={`engagement-status-${threat.id}`}>
                        ENGAGED
                      </Badge>
                    ) : threat.assignedDefender ? (
                      <div className="text-yellow-600" data-testid={`assigned-defender-${threat.id}`}>
                        Assigned: {threat.assignedDefender}
                      </div>
                    ) : (
                      <div className="text-red-500" data-testid={`unattended-${threat.id}`}>
                        UNATTENDED
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {!threat.assignedDefender && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => onAssignDefender(threat.id)}
                        data-testid={`button-assign-${threat.id}`}
                      >
                        Assign
                      </Button>
                    )}
                    {!threat.isEngaged && (
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => onEngageThreat(threat.id)}
                        data-testid={`button-engage-${threat.id}`}
                      >
                        Engage
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </CardContent>
    </Card>
  );
}