import { useState } from 'react';
import CommandHeader from '../CommandHeader';
import { SidebarProvider } from "@/components/ui/sidebar";

export default function CommandHeaderExample() {
  const [missionStatus, setMissionStatus] = useState<"STANDBY" | "ACTIVE" | "ALERT" | "OFFLINE">("ACTIVE");

  return (
    <SidebarProvider>
      <div className="w-full">
        <CommandHeader 
          missionStatus={missionStatus}
          activeThreats={2}
          onLogout={() => {
            console.log("Logout clicked");
            alert("Secure logout would be initiated");
          }}
          user={{
            name: "Commander Sarah Chen",
            email: "s.chen@defense.mil",
            rank: "LT COL"
          }}
        />
        <div className="p-4 bg-background">
          <p className="text-muted-foreground mb-2">Current Status: {missionStatus}</p>
          <div className="flex gap-2">
            <button 
              onClick={() => setMissionStatus("STANDBY")}
              className="px-3 py-1 bg-yellow-500 text-black rounded text-sm"
            >
              STANDBY
            </button>
            <button 
              onClick={() => setMissionStatus("ACTIVE")}
              className="px-3 py-1 bg-green-500 text-white rounded text-sm"
            >
              ACTIVE
            </button>
            <button 
              onClick={() => setMissionStatus("ALERT")}
              className="px-3 py-1 bg-red-500 text-white rounded text-sm"
            >
              ALERT
            </button>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}