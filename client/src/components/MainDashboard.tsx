import { useState } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./AppSidebar";
import CommandHeader from "./CommandHeader";
import DroneCard, { DroneStatus } from "./DroneCard";
import ThreatDisplay, { ThreatInfo } from "./ThreatDisplay";
import MetricsDashboard, { MetricsData } from "./MetricsDashboard";
import VisualizationPanel from "./VisualizationPanel";
import CommandConsole from "./CommandConsole";
import ScenarioBuilder, { ScenarioConfig } from "./ScenarioBuilder";

interface MainDashboardProps {
  user: {
    name: string;
    email: string;
    rank: string;
  };
  onLogout: () => void;
}

export default function MainDashboard({ user, onLogout }: MainDashboardProps) {
  const [activeSection, setActiveSection] = useState("/command");
  const [selectedDrone, setSelectedDrone] = useState<string | null>(null);
  const [isSimulationRunning, setIsSimulationRunning] = useState(false);
  const [systemStatus, setSystemStatus] = useState<"OPERATIONAL" | "ALERT" | "OFFLINE">("OPERATIONAL");

  // todo: remove mock functionality - Mock data for demonstration
  const mockDrones: DroneStatus[] = [
    {
      id: "alpha-01",
      callsign: "ALPHA-01",
      type: "INTERCEPTOR",
      status: "ACTIVE",
      position: { x: 125.3, y: 67.8, z: 150 },
      battery: 85,
      signal: 92,
      mission: "PATROL SECTOR 7",
      weaponStatus: "ARMED"
    },
    {
      id: "bravo-02", 
      callsign: "BRAVO-02",
      type: "RECON",
      status: "ENGAGED",
      position: { x: 89.1, y: 134.5, z: 200 },
      battery: 67,
      signal: 78,
      mission: "INTERCEPT HOSTILE",
      target: "ENEMY-03",
      weaponStatus: "ARMED"
    },
    {
      id: "charlie-03",
      callsign: "CHARLIE-03", 
      type: "PATROL",
      status: "RETURNING",
      position: { x: 45.2, y: 12.9, z: 75 },
      battery: 23,
      signal: 56,
      mission: "RTB - LOW FUEL",
      weaponStatus: "DISARMED"
    },
    {
      id: "delta-04",
      callsign: "DELTA-04",
      type: "INTERCEPTOR", 
      status: "STANDBY",
      position: { x: 0.0, y: 0.0, z: 0 },
      battery: 98,
      signal: 95,
      mission: "BASE STANDBY",
      weaponStatus: "ARMED"
    }
  ];

  const mockThreats: ThreatInfo[] = [
    {
      id: "t001",
      type: "GROUND_ATTACK",
      severity: "CRITICAL",
      position: { x: 45.2, y: 78.1, z: 120 },
      speed: 85,
      heading: 270,
      timeToTarget: 8,
      targetAsset: "COMMAND-CENTER",
      isEngaged: false
    },
    {
      id: "t002", 
      type: "AIR_TO_AIR",
      severity: "HIGH",
      position: { x: 125.7, y: 34.5, z: 180 },
      speed: 120,
      heading: 135,
      timeToTarget: 25,
      assignedDefender: "ALPHA-01",
      isEngaged: true
    },
    {
      id: "t003",
      type: "SURVEILLANCE", 
      severity: "MEDIUM",
      position: { x: 89.3, y: 156.8, z: 250 },
      speed: 45,
      heading: 90,
      timeToTarget: 180,
      isEngaged: false
    }
  ];

  const mockMetrics: MetricsData = {
    activeDrones: 18,
    totalDrones: 24,
    activeThreats: 3,
    engagements: 2,
    successRate: 94,
    systemHealth: 87,
    responseTime: 3.2,
    protectedAssets: 12,
    totalAssets: 15
  };

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  const renderMainContent = () => {
    switch (activeSection) {
      case "/operations":
        return (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-full">
            <div className="xl:col-span-2">
              <VisualizationPanel 
                isSimulationRunning={isSimulationRunning}
                onSimulationToggle={() => setIsSimulationRunning(!isSimulationRunning)}
                onReset={() => setIsSimulationRunning(false)}
                droneCount={mockDrones.length}
                threatCount={mockThreats.length}
              />
            </div>
            <div className="space-y-6">
              <ThreatDisplay 
                threats={mockThreats}
                onEngageThreat={(threatId) => console.log("Engaging:", threatId)}
                onAssignDefender={(threatId) => console.log("Assigning defender:", threatId)}
              />
              <CommandConsole 
                systemStatus={systemStatus}
                onEmergencyStop={() => {
                  setIsSimulationRunning(false);
                  console.log("Emergency stop");
                }}
                onAllDefend={() => console.log("All defend")}
                onAllRTB={() => console.log("All RTB")}
                onSystemRestart={() => {
                  setSystemStatus("OFFLINE");
                  setTimeout(() => setSystemStatus("OPERATIONAL"), 3000);
                }}
              />
            </div>
          </div>
        );

      case "/fleet":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {mockDrones.map((drone) => (
                <DroneCard 
                  key={drone.id}
                  drone={drone}
                  isSelected={selectedDrone === drone.id}
                  onSelect={setSelectedDrone}
                  onCommand={(droneId, command) => console.log(`Command ${command} to ${droneId}`)}
                />
              ))}
            </div>
          </div>
        );

      case "/threats":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ThreatDisplay 
              threats={mockThreats}
              onEngageThreat={(threatId) => console.log("Engaging:", threatId)}
              onAssignDefender={(threatId) => console.log("Assigning defender:", threatId)}
            />
            <div className="space-y-6">
              <MetricsDashboard metrics={mockMetrics} />
            </div>
          </div>
        );

      case "/missions":
        return (
          <div className="max-w-4xl">
            <ScenarioBuilder 
              onStartScenario={(config: ScenarioConfig) => {
                console.log("Starting scenario:", config);
                setIsSimulationRunning(true);
                setActiveSection("/operations");
              }}
              onSaveScenario={(config: ScenarioConfig) => {
                console.log("Saving scenario:", config);
              }}
            />
          </div>
        );

      case "/analytics":
        return (
          <div className="space-y-6">
            <MetricsDashboard metrics={mockMetrics} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <VisualizationPanel 
                isSimulationRunning={false}
                droneCount={mockDrones.length}
                threatCount={mockThreats.length}
              />
              <div className="space-y-4">
                <ThreatDisplay 
                  threats={mockThreats}
                  onEngageThreat={(threatId) => console.log("Engaging:", threatId)}
                  onAssignDefender={(threatId) => console.log("Assigning defender:", threatId)}
                />
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <MetricsDashboard metrics={mockMetrics} />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <VisualizationPanel 
                isSimulationRunning={isSimulationRunning}
                onSimulationToggle={() => setIsSimulationRunning(!isSimulationRunning)}
                onReset={() => setIsSimulationRunning(false)}
                droneCount={mockDrones.length}
                threatCount={mockThreats.length}
              />
              <div className="space-y-6">
                <ThreatDisplay 
                  threats={mockThreats}
                  onEngageThreat={(threatId) => console.log("Engaging:", threatId)}
                  onAssignDefender={(threatId) => console.log("Assigning defender:", threatId)}
                />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar 
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
        
        <div className="flex flex-col flex-1 overflow-hidden">
          <CommandHeader 
            missionStatus={isSimulationRunning ? "ACTIVE" : "STANDBY"}
            activeThreats={mockThreats.length}
            onLogout={onLogout}
            user={user}
          />
          
          <main className="flex-1 overflow-auto p-6 bg-background">
            {renderMainContent()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}