import ScenarioBuilder, { ScenarioConfig } from '../ScenarioBuilder';

export default function ScenarioBuilderExample() {
  return (
    <div className="p-4 bg-background">
      <ScenarioBuilder 
        onStartScenario={(config: ScenarioConfig) => {
          console.log("Starting scenario:", config);
          alert(`Starting scenario: ${config.name}\n${config.friendlyDrones}v${config.enemyDrones} drones\nThreat Level: ${config.threatLevel}`);
        }}
        onSaveScenario={(config: ScenarioConfig) => {
          console.log("Saving scenario:", config);
          alert(`Scenario "${config.name}" saved successfully`);
        }}
      />
    </div>
  );
}