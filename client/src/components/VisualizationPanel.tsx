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
          className={`relative bg-black/20 rounded-lg overflow-hidden border-2 border-dashed border-muted/50 ${
            showGrid ? 'bg-grid-pattern' : ''
          }`} 
          style={{ height: '400px' }}
          data-testid="visualization-area"
        >
          {/* Placeholder for 3D visualization */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto bg-primary/20 rounded-lg flex items-center justify-center">
                <Grid3x3 className="w-8 h-8 text-primary/50" />
              </div>
              <p className="text-muted-foreground text-sm">3D Tactical Visualization</p>
              <p className="text-xs text-muted-foreground">
                {show3D ? 'Three.js integration ready' : '2D Mode Active'}
              </p>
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