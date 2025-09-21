import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  Target, 
  Users, 
  Zap, 
  Activity,
  TrendingUp,
  AlertTriangle
} from "lucide-react";

export interface MetricsData {
  activeDrones: number;
  totalDrones: number;
  activeThreats: number;
  engagements: number;
  successRate: number;
  systemHealth: number;
  responseTime: number; // in seconds
  protectedAssets: number;
  totalAssets: number;
}

interface MetricsDashboardProps {
  metrics: MetricsData;
  isLive?: boolean;
}

export default function MetricsDashboard({ metrics, isLive = true }: MetricsDashboardProps) {
  const getHealthColor = (health: number) => {
    if (health >= 90) return "text-green-500";
    if (health >= 70) return "text-yellow-500";
    return "text-red-500";
  };

  const formatResponseTime = (seconds: number) => {
    return seconds < 10 ? `${seconds.toFixed(1)}s` : `${Math.round(seconds)}s`;
  };

  const metricCards = [
    {
      title: "Fleet Status",
      value: `${metrics.activeDrones}/${metrics.totalDrones}`,
      description: "Active Drones",
      icon: Users,
      progress: (metrics.activeDrones / metrics.totalDrones) * 100,
      color: "text-blue-500",
      testId: "metric-fleet"
    },
    {
      title: "Active Threats",
      value: metrics.activeThreats.toString(),
      description: "Requiring Attention",
      icon: AlertTriangle,
      color: metrics.activeThreats > 0 ? "text-red-500" : "text-green-500",
      testId: "metric-threats"
    },
    {
      title: "Mission Success",
      value: `${metrics.successRate}%`,
      description: "Engagement Rate",
      icon: Target,
      progress: metrics.successRate,
      color: "text-green-500",
      testId: "metric-success"
    },
    {
      title: "System Health",
      value: `${metrics.systemHealth}%`,
      description: "Overall Status",
      icon: Activity,
      progress: metrics.systemHealth,
      color: getHealthColor(metrics.systemHealth),
      testId: "metric-health"
    },
    {
      title: "Response Time",
      value: formatResponseTime(metrics.responseTime),
      description: "Avg. Reaction",
      icon: Zap,
      color: metrics.responseTime < 5 ? "text-green-500" : "text-yellow-500",
      testId: "metric-response"
    },
    {
      title: "Asset Protection",
      value: `${metrics.protectedAssets}/${metrics.totalAssets}`,
      description: "Secured Assets",
      icon: Shield,
      progress: (metrics.protectedAssets / metrics.totalAssets) * 100,
      color: "text-blue-500",
      testId: "metric-assets"
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Mission Metrics</h3>
        {isLive && (
          <Badge variant="secondary" className="animate-pulse" data-testid="badge-live-status">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            LIVE
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metricCards.map((metric) => {
          const IconComponent = metric.icon;
          
          return (
            <Card key={metric.title} className="hover-elevate" data-testid={metric.testId}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {metric.title}
                </CardTitle>
                <IconComponent className={`h-4 w-4 ${metric.color}`} />
              </CardHeader>
              
              <CardContent>
                <div className="space-y-2">
                  <div className={`text-2xl font-bold font-mono ${metric.color}`} data-testid={`value-${metric.testId}`}>
                    {metric.value}
                  </div>
                  
                  <p className="text-xs text-muted-foreground">
                    {metric.description}
                  </p>
                  
                  {metric.progress !== undefined && (
                    <div className="space-y-1">
                      <Progress 
                        value={metric.progress} 
                        className="h-1" 
                        data-testid={`progress-${metric.testId}`}
                      />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>0%</span>
                        <span>100%</span>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Stats Row */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4" />
            Operational Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-lg font-mono font-bold text-blue-500" data-testid="stat-engagements">
                {metrics.engagements}
              </div>
              <div className="text-xs text-muted-foreground">Total Engagements</div>
            </div>
            
            <div>
              <div className="text-lg font-mono font-bold text-green-500" data-testid="stat-interceptions">
                {Math.round(metrics.engagements * (metrics.successRate / 100))}
              </div>
              <div className="text-xs text-muted-foreground">Successful Interceptions</div>
            </div>
            
            <div>
              <div className="text-lg font-mono font-bold text-yellow-500" data-testid="stat-unattended">
                {Math.max(0, metrics.activeThreats - metrics.engagements)}
              </div>
              <div className="text-xs text-muted-foreground">Unattended Threats</div>
            </div>
            
            <div>
              <div className={`text-lg font-mono font-bold ${getHealthColor(metrics.systemHealth)}`} data-testid="stat-operational">
                {metrics.systemHealth >= 90 ? "OPTIMAL" : metrics.systemHealth >= 70 ? "CAUTION" : "ALERT"}
              </div>
              <div className="text-xs text-muted-foreground">System Status</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}