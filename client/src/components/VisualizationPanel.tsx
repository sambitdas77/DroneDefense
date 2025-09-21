import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ZoomIn, 
  ZoomOut, 
  Grid3x3,
  Eye,
  EyeOff,
  Maximize
} from "lucide-react";

interface VisualizationPanelProps {
  isSimulationRunning?: boolean;
  onSimulationToggle?: () => void;
  onReset?: () => void;
  droneCount?: number;
  threatCount?: number;
}

export default function VisualizationPanel({
  isSimulationRunning = false,
  onSimulationToggle,
  onReset,
  droneCount = 18,
  threatCount = 3
}: VisualizationPanelProps) {
  const [showGrid, setShowGrid] = useState(true);
  const [show3D, setShow3D] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(100);

  const handleSimulationToggle = () => {
    console.log("Simulation toggle:", !isSimulationRunning);
    onSimulationToggle?.();
  };

  const handleReset = () => {
    console.log("Simulation reset");
    onReset?.();
  };

  const handleZoom = (direction: 'in' | 'out') => {
    const newZoom = direction === 'in' 
      ? Math.min(200, zoomLevel + 10)
      : Math.max(50, zoomLevel - 10);
    setZoomLevel(newZoom);
    console.log("Zoom level:", newZoom);
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            3D Tactical View
            <Badge variant="outline" className="text-xs" data-testid="badge-zoom">
              {zoomLevel}%
            </Badge>
          </CardTitle>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowGrid(!showGrid)}
              data-testid="button-toggle-grid"
            >
              <Grid3x3 className={`w-4 h-4 ${showGrid ? 'text-primary' : 'text-muted-foreground'}`} />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShow3D(!show3D)}
              data-testid="button-toggle-3d"
            >
              {show3D ? (
                <Eye className="w-4 h-4 text-primary" />
              ) : (
                <EyeOff className="w-4 h-4 text-muted-foreground" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              data-testid="button-fullscreen"
            >
              <Maximize className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Control Panel */}
        <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
          <div className="flex items-center gap-4">
            <Button
              variant={isSimulationRunning ? "destructive" : "default"}
              size="sm"
              onClick={handleSimulationToggle}
              data-testid="button-simulation-toggle"
            >
              {isSimulationRunning ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Stop
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start
                </>
              )}
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              data-testid="button-reset"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleZoom('out')}
              disabled={zoomLevel <= 50}
              data-testid="button-zoom-out"
            >
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleZoom('in')}
              disabled={zoomLevel >= 200}
              data-testid="button-zoom-in"
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Status Bar */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-muted-foreground">Friendly: </span>
              <span className="font-mono" data-testid="count-friendly">{droneCount}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-muted-foreground">Hostile: </span>
              <span className="font-mono" data-testid="count-hostile">{threatCount}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {isSimulationRunning && (
              <Badge variant="default" className="animate-pulse" data-testid="badge-simulation-status">
                SIMULATION ACTIVE
              </Badge>
            )}
          </div>
        </div>

        {/* 3D Visualization Area */}
        <div 
          className={`relative bg-black/20 rounded-lg overflow-hidden border-2 border-dashed border-muted/50`} 
          style={{ height: '400px' }}
          data-testid="visualization-area"
        >
          {/* Tactical Map Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/10 via-transparent to-blue-900/10">
            {/* Grid Pattern */}
            {showGrid && (
              <div className="absolute inset-0">
                <svg width="100%" height="100%" className="opacity-30">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
            )}

            {/* Radar Sweep Animation */}
            {isSimulationRunning && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-64 h-64">
                  <div className="absolute inset-0 rounded-full border-2 border-green-500/30"></div>
                  <div className="absolute inset-4 rounded-full border border-green-500/20"></div>
                  <div className="absolute inset-8 rounded-full border border-green-500/20"></div>
                  <div className="absolute inset-12 rounded-full border border-green-500/20"></div>
                  
                  {/* Radar Sweep Line */}
                  <div className="absolute top-1/2 left-1/2 w-32 h-0.5 bg-gradient-to-r from-green-500 to-transparent origin-left transform -translate-y-0.5 animate-spin opacity-60"></div>
                </div>
              </div>
            )}

            {/* Drone Markers */}
            <div className="absolute top-20 left-16">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
              <div className="text-xs text-green-400 mt-1 font-mono">ALPHA-01</div>
            </div>
            
            <div className="absolute top-32 right-24">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
              <div className="text-xs text-green-400 mt-1 font-mono">BRAVO-02</div>
            </div>

            <div className="absolute bottom-24 left-20">
              <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse shadow-lg shadow-yellow-500/50"></div>
              <div className="text-xs text-yellow-400 mt-1 font-mono">CHARLIE-03</div>
            </div>

            {/* Threat Markers */}
            <div className="absolute top-16 right-16">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
              <div className="text-xs text-red-400 mt-1 font-mono">THREAT-01</div>
            </div>

            <div className="absolute bottom-32 right-32">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></div>
              <div className="text-xs text-red-400 mt-1 font-mono">THREAT-02</div>
            </div>

            {/* Protected Assets */}
            <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2">
              <div className="w-4 h-4 bg-blue-500 rounded-sm shadow-lg shadow-blue-500/50"></div>
              <div className="text-xs text-blue-400 mt-1 font-mono">COMMAND</div>
            </div>

            <div className="absolute top-1/2 left-12 transform -translate-y-1/2">
              <div className="w-4 h-4 bg-blue-500 rounded-sm shadow-lg shadow-blue-500/50"></div>
              <div className="text-xs text-blue-400 mt-1 font-mono">ASSET-A</div>
            </div>

            {/* Engagement Lines */}
            {isSimulationRunning && (
              <>
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <line x1="64" y1="128" x2="320" y2="64" stroke="rgb(239 68 68)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse opacity-60" />
                  <line x1="320" y1="96" x2="384" y2="64" stroke="rgb(34 197 94)" strokeWidth="2" className="opacity-80" />
                </svg>
              </>
            )}

            {/* Status Overlay */}
            <div className="absolute top-4 left-4 text-xs font-mono text-primary bg-background/80 p-2 rounded backdrop-blur-sm">
              <div className="text-green-400">SECTOR: ALPHA-7</div>
              <div className="text-blue-400">RANGE: 5.2 KM</div>
              <div className="text-yellow-400">ALT: 50-300M</div>
            </div>
          </div>

          {/* Coordinate System Overlay */}
          {showGrid && (
            <div className="absolute top-4 left-4 text-xs font-mono text-muted-foreground bg-background/80 p-2 rounded">
              <div>X: 0.0 - 500.0</div>
              <div>Y: 0.0 - 500.0</div>
              <div>Z: 0.0 - 300.0</div>
            </div>
          )}

          {/* Simulation Time */}
          {isSimulationRunning && (
            <div className="absolute top-4 right-4 text-xs font-mono text-green-500 bg-background/80 p-2 rounded" data-testid="simulation-time">
              SIM: 00:45:23
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
            <span>Friendly Drones</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-sm"></div>
            <span>Enemy Threats</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
            <span>Protected Assets</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-sm"></div>
            <span>Engagement Zone</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}