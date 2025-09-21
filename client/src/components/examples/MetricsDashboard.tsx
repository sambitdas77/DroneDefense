import { useState, useEffect } from 'react';
import MetricsDashboard, { MetricsData } from '../MetricsDashboard';

export default function MetricsDashboardExample() {
  // todo: remove mock functionality
  const [metrics, setMetrics] = useState<MetricsData>({
    activeDrones: 18,
    totalDrones: 24,
    activeThreats: 3,
    engagements: 2,
    successRate: 94,
    systemHealth: 87,
    responseTime: 3.2,
    protectedAssets: 12,
    totalAssets: 15
  });

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        responseTime: Math.max(1, prev.responseTime + (Math.random() - 0.5) * 0.5),
        systemHealth: Math.min(100, Math.max(60, prev.systemHealth + (Math.random() - 0.5) * 2)),
        successRate: Math.min(100, Math.max(80, prev.successRate + (Math.random() - 0.5) * 1))
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-4 bg-background">
      <MetricsDashboard metrics={metrics} isLive={true} />
    </div>
  );
}