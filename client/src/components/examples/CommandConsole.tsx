import { useState } from 'react';
import CommandConsole from '../CommandConsole';

export default function CommandConsoleExample() {
  const [systemStatus, setSystemStatus] = useState<"OPERATIONAL" | "ALERT" | "OFFLINE">("OPERATIONAL");

  return (
    <div className="p-4 bg-background">
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">System Status Controls</h3>
        <div className="flex gap-2">
          <button 
            onClick={() => setSystemStatus("OPERATIONAL")}
            className="px-3 py-1 bg-green-500 text-white rounded text-sm"
          >
            OPERATIONAL
          </button>
          <button 
            onClick={() => setSystemStatus("ALERT")}
            className="px-3 py-1 bg-yellow-500 text-black rounded text-sm"
          >
            ALERT
          </button>
          <button 
            onClick={() => setSystemStatus("OFFLINE")}
            className="px-3 py-1 bg-red-500 text-white rounded text-sm"
          >
            OFFLINE
          </button>
        </div>
      </div>

      <CommandConsole 
        systemStatus={systemStatus}
        onEmergencyStop={() => {
          console.log("Emergency stop executed");
          alert("EMERGENCY STOP: All drone operations halted");
        }}
        onAllDefend={() => {
          console.log("All defend executed");
          alert("ALL DEFEND: Drones switching to defensive positions");
        }}
        onAllRTB={() => {
          console.log("All RTB executed");
          alert("ALL RTB: All drones returning to base");
        }}
        onSystemRestart={() => {
          console.log("System restart executed");
          setSystemStatus("OFFLINE");
          alert("System restarting...");
          setTimeout(() => setSystemStatus("OPERATIONAL"), 2000);
        }}
      />
    </div>
  );
}