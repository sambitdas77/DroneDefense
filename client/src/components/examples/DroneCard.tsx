import { useState } from 'react';
import DroneCard, { DroneStatus } from '../DroneCard';

export default function DroneCardExample() {
  const [selectedDrone, setSelectedDrone] = useState<string | null>(null);

  // todo: remove mock functionality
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
    }
  ];

  return (
    <div className="p-4 space-y-4 bg-background">
      <h3 className="text-lg font-semibold mb-4">Drone Fleet Status</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockDrones.map((drone) => (
          <DroneCard 
            key={drone.id}
            drone={drone}
            isSelected={selectedDrone === drone.id}
            onSelect={setSelectedDrone}
            onCommand={(droneId, command) => {
              console.log(`Command ${command} sent to ${droneId}`);
              alert(`Command ${command} sent to drone ${droneId}`);
            }}
          />
        ))}
      </div>
      {selectedDrone && (
        <p className="text-sm text-muted-foreground">
          Selected drone: {selectedDrone}
        </p>
      )}
    </div>
  );
}