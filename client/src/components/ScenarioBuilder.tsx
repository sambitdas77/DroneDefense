import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  Play, 
  Save, 
  RotateCcw,
  Users,
  Target,
  Shield
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface ScenarioConfig {
  name: string;
  friendlyDrones: number;
  enemyDrones: number;
  protectedAssets: number;
  terrainType: "URBAN" | "DESERT" | "FOREST" | "OPEN";
  threatLevel: "LOW" | "MEDIUM" | "HIGH" | "EXTREME";
  duration: number; // in minutes
  objectives: string[];
}

interface ScenarioBuilderProps {
  onStartScenario: (config: ScenarioConfig) => void;
  onSaveScenario: (config: ScenarioConfig) => void;
  predefinedScenarios?: ScenarioConfig[];
}

export default function ScenarioBuilder({
  onStartScenario,
  onSaveScenario,
  predefinedScenarios = []
}: ScenarioBuilderProps) {
  const [config, setConfig] = useState<ScenarioConfig>({
    name: "Custom Scenario",
    friendlyDrones: 12,
    enemyDrones: 6,
    protectedAssets: 3,
    terrainType: "URBAN",
    threatLevel: "MEDIUM",
    duration: 15,
    objectives: ["Protect all ground assets", "Neutralize hostile drones"]
  });

  const [selectedPreset, setSelectedPreset] = useState<string>("");

  const presets: ScenarioConfig[] = [
    {
      name: "Basic Defense",
      friendlyDrones: 8,
      enemyDrones: 4,
      protectedAssets: 2,
      terrainType: "OPEN",
      threatLevel: "LOW",
      duration: 10,
      objectives: ["Protect assets", "Learn basic tactics"]
    },
    {
      name: "Urban Assault",
      friendlyDrones: 15,
      enemyDrones: 12,
      protectedAssets: 5,
      terrainType: "URBAN",
      threatLevel: "HIGH",
      duration: 20,
      objectives: ["Defend city center", "Minimize collateral damage"]
    },
    {
      name: "Swarm Attack",
      friendlyDrones: 20,
      enemyDrones: 25,
      protectedAssets: 8,
      terrainType: "FOREST",
      threatLevel: "EXTREME",
      duration: 30,
      objectives: ["Survive overwhelming odds", "Protect critical infrastructure"]
    }
  ];

  const loadPreset = (presetName: string) => {
    const preset = presets.find(p => p.name === presetName);
    if (preset) {
      setConfig(preset);
      setSelectedPreset(presetName);
      console.log("Loaded preset:", presetName);
    }
  };

  const resetConfig = () => {
    setConfig({
      name: "Custom Scenario",
      friendlyDrones: 12,
      enemyDrones: 6,
      protectedAssets: 3,
      terrainType: "URBAN",
      threatLevel: "MEDIUM",
      duration: 15,
      objectives: ["Protect all ground assets", "Neutralize hostile drones"]
    });
    setSelectedPreset("");
    console.log("Configuration reset");
  };

  const handleStartScenario = () => {
    console.log("Starting scenario:", config);
    onStartScenario(config);
  };

  const handleSaveScenario = () => {
    console.log("Saving scenario:", config);
    onSaveScenario(config);
  };

  const getThreatColor = (level: string) => {
    switch (level) {
      case "LOW": return "text-green-500";
      case "MEDIUM": return "text-yellow-500";
      case "HIGH": return "text-red-500";
      case "EXTREME": return "text-red-600";
      default: return "text-gray-500";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Scenario Builder
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Preset Scenarios */}
        <div className="space-y-3">
          <Label>Quick Start Presets</Label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {presets.map((preset) => (
              <Button
                key={preset.name}
                variant={selectedPreset === preset.name ? "default" : "outline"}
                onClick={() => loadPreset(preset.name)}
                className="h-auto p-3 text-left"
                data-testid={`preset-${preset.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="w-full">
                  <div className="font-semibold text-sm">{preset.name}</div>
                  <div className="text-xs opacity-70 mt-1">
                    {preset.friendlyDrones}v{preset.enemyDrones} • {preset.threatLevel}
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Scenario Name */}
        <div className="space-y-2">
          <Label htmlFor="scenario-name">Scenario Name</Label>
          <Input
            id="scenario-name"
            value={config.name}
            onChange={(e) => setConfig(prev => ({ ...prev, name: e.target.value }))}
            data-testid="input-scenario-name"
          />
        </div>

        {/* Force Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Users className="w-4 h-4 text-green-500" />
              Friendly Drones
            </Label>
            <Slider
              value={[config.friendlyDrones]}
              onValueChange={([value]) => setConfig(prev => ({ ...prev, friendlyDrones: value }))}
              max={30}
              min={1}
              step={1}
              className="py-4"
              data-testid="slider-friendly-drones"
            />
            <div className="text-center text-sm font-mono text-green-500">
              {config.friendlyDrones}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Target className="w-4 h-4 text-red-500" />
              Enemy Drones
            </Label>
            <Slider
              value={[config.enemyDrones]}
              onValueChange={([value]) => setConfig(prev => ({ ...prev, enemyDrones: value }))}
              max={30}
              min={1}
              step={1}
              className="py-4"
              data-testid="slider-enemy-drones"
            />
            <div className="text-center text-sm font-mono text-red-500">
              {config.enemyDrones}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-500" />
              Protected Assets
            </Label>
            <Slider
              value={[config.protectedAssets]}
              onValueChange={([value]) => setConfig(prev => ({ ...prev, protectedAssets: value }))}
              max={10}
              min={1}
              step={1}
              className="py-4"
              data-testid="slider-protected-assets"
            />
            <div className="text-center text-sm font-mono text-blue-500">
              {config.protectedAssets}
            </div>
          </div>
        </div>

        {/* Environment Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Terrain Type</Label>
            <Select
              value={config.terrainType}
              onValueChange={(value: any) => setConfig(prev => ({ ...prev, terrainType: value }))}
            >
              <SelectTrigger data-testid="select-terrain">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="URBAN">Urban Environment</SelectItem>
                <SelectItem value="DESERT">Desert Terrain</SelectItem>
                <SelectItem value="FOREST">Forest Cover</SelectItem>
                <SelectItem value="OPEN">Open Field</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Threat Level</Label>
            <Select
              value={config.threatLevel}
              onValueChange={(value: any) => setConfig(prev => ({ ...prev, threatLevel: value }))}
            >
              <SelectTrigger data-testid="select-threat-level">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="LOW">Low Intensity</SelectItem>
                <SelectItem value="MEDIUM">Medium Intensity</SelectItem>
                <SelectItem value="HIGH">High Intensity</SelectItem>
                <SelectItem value="EXTREME">Extreme Intensity</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Duration */}
        <div className="space-y-2">
          <Label>Simulation Duration (minutes)</Label>
          <Slider
            value={[config.duration]}
            onValueChange={([value]) => setConfig(prev => ({ ...prev, duration: value }))}
            max={60}
            min={5}
            step={5}
            className="py-4"
            data-testid="slider-duration"
          />
          <div className="text-center text-sm font-mono">
            {config.duration} minutes
          </div>
        </div>

        {/* Current Configuration Summary */}
        <div className="p-4 bg-muted/30 rounded-lg space-y-2">
          <h4 className="text-sm font-medium">Configuration Summary</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
            <div>
              <span className="text-muted-foreground">Forces: </span>
              <span className="font-mono">{config.friendlyDrones}v{config.enemyDrones}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Assets: </span>
              <span className="font-mono">{config.protectedAssets}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Terrain: </span>
              <span className="font-mono">{config.terrainType}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Threat: </span>
              <span className={`font-mono ${getThreatColor(config.threatLevel)}`}>
                {config.threatLevel}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={handleStartScenario}
            className="flex-1"
            data-testid="button-start-scenario"
          >
            <Play className="w-4 h-4 mr-2" />
            Start Scenario
          </Button>
          
          <Button
            variant="outline"
            onClick={handleSaveScenario}
            data-testid="button-save-scenario"
          >
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          
          <Button
            variant="outline"
            onClick={resetConfig}
            data-testid="button-reset-scenario"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}