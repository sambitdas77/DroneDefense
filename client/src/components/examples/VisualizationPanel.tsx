import { useState } from 'react';
import VisualizationPanel from '../VisualizationPanel';

export default function VisualizationPanelExample() {
  const [isRunning, setIsRunning] = useState(false);
  const [droneCount, setDroneCount] = useState(18);
  const [threatCount, setThreatCount] = useState(3);

  return (
    <div className="p-4 bg-background">
      <VisualizationPanel 
        isSimulationRunning={isRunning}
        onSimulationToggle={() => {
          setIsRunning(!isRunning);
          console.log("Simulation", !isRunning ? "started" : "stopped");
        }}
        onReset={() => {
          setIsRunning(false);
          console.log("Simulation reset");
          alert("Simulation reset to initial state");
        }}
        droneCount={droneCount}
        threatCount={threatCount}
      />
    </div>
  );
}