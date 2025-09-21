import ThreatDisplay, { ThreatInfo } from '../ThreatDisplay';

export default function ThreatDisplayExample() {
  // todo: remove mock functionality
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

  return (
    <div className="p-4 bg-background">
      <ThreatDisplay 
        threats={mockThreats}
        onEngageThreat={(threatId) => {
          console.log(`Engaging threat: ${threatId}`);
          alert(`Engaging threat: ${threatId}`);
        }}
        onAssignDefender={(threatId) => {
          console.log(`Assigning defender to threat: ${threatId}`);
          alert(`Assigning defender to threat: ${threatId}`);
        }}
      />
    </div>
  );
}