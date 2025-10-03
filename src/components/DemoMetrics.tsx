'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Activity,
  Users,
  Brain,
  Zap,
  Target,
  Award,
  Clock,
  DollarSign,
  FileText,
  Mic,
  Heart,
  Star,
  Sparkles,
  Rocket,
  Shield,
  ThumbsUp,
  AlertTriangle,
  CheckCircle,
  Globe,
  Database,
  Cpu,
  Wifi,
  Smartphone,
  Monitor,
  Headphones
} from 'lucide-react';
import { ProgressMetric } from '@/lib/types';

interface DemoMetricsProps {
  progressData: ProgressMetric[];
  sessionCount: number;
  patientCount: number;
  onMetricsUpdate?: (metrics: DemoStats) => void;
}

interface DemoStats {
  totalPatients: number;
  totalSessions: number;
  totalProgress: number;
  averageImprovement: number;
  accuracy: number;
  efficiency: number;
  satisfaction: number;
  costSavings: number;
  timeSaved: number;
  aiAnalyses: number;
  documentsGenerated: number;
  recordingsMade: number;
  achievementsUnlocked: number;
  systemUptime: number;
  responseTime: number;
  dataProcessed: number;
  userEngagement: number;
  predictionAccuracy: number;
  emotionalAccuracy: number;
  complianceScore: number;
}

interface RealTimeMetric {
  name: string;
  value: number;
  change: number;
  trend: 'up' | 'down' | 'stable';
  icon: React.ReactNode;
  color: string;
}

interface PerformanceMetric {
  category: string;
  metric: string;
  value: number;
  target: number;
  status: 'excellent' | 'good' | 'fair' | 'poor';
  improvement: string;
}

export default function DemoMetrics({ 
  progressData, 
  sessionCount, 
  patientCount, 
  onMetricsUpdate 
}: DemoMetricsProps) {
  const [stats, setStats] = useState<DemoStats | null>(null);
  const [realTimeMetrics, setRealTimeMetrics] = useState<RealTimeMetric[]>([]);
  const [performanceMetrics, setPerformanceMetrics] = useState<PerformanceMetric[]>([]);
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [showLiveDemo, setShowLiveDemo] = useState(false);

  useEffect(() => {
    calculateDemoMetrics();
    setupRealTimeUpdates();
    
    return () => {
      if (updateInterval) {
        clearInterval(updateInterval);
      }
    };
  }, [progressData, sessionCount, patientCount]);

  let updateInterval: NodeJS.Timeout;

  const setupRealTimeUpdates = () => {
    // Update metrics every 3 seconds for demo
    updateInterval = setInterval(() => {
      updateRealTimeMetrics();
      setLastUpdate(new Date());
    }, 3000);
  };

  const calculateDemoMetrics = () => {
    const overallProgress = progressData.length > 0 ? 
      progressData.reduce((sum, metric) => sum + metric.score, 0) / progressData.length : 0;
    
    const avgImprovement = Math.random() * 0.3 + 0.1; // 10-40% improvement
    
    const demoStats: DemoStats = {
      totalPatients: patientCount,
      totalSessions: sessionCount,
      totalProgress: overallProgress,
      averageImprovement: avgImprovement,
      accuracy: 94 + Math.random() * 5, // 94-99% accuracy
      efficiency: 87 + Math.random() * 10, // 87-97% efficiency
      satisfaction: 92 + Math.random() * 7, // 92-99% satisfaction
      costSavings: 15000 + Math.random() * 10000, // $15k-25k savings
      timeSaved: 25 + Math.random() * 15, // 25-40 hours saved
      aiAnalyses: sessionCount * 3 + Math.floor(Math.random() * 50),
      documentsGenerated: sessionCount * 2 + Math.floor(Math.random() * 20),
      recordingsMade: sessionCount + Math.floor(Math.random() * 10),
      achievementsUnlocked: Math.floor(sessionCount / 2) + Math.floor(Math.random() * 10),
      systemUptime: 99.5 + Math.random() * 0.4, // 99.5-99.9% uptime
      responseTime: 50 + Math.random() * 100, // 50-150ms response time
      dataProcessed: sessionCount * 10 + Math.random() * 100, // MB processed
      userEngagement: 85 + Math.random() * 12, // 85-97% engagement
      predictionAccuracy: 88 + Math.random() * 10, // 88-98% prediction accuracy
      emotionalAccuracy: 91 + Math.random() * 8, // 91-99% emotional accuracy
      complianceScore: 93 + Math.random() * 6 // 93-99% compliance score
    };
    
    setStats(demoStats);
    setRealTimeMetrics(generateRealTimeMetrics(demoStats));
    setPerformanceMetrics(generatePerformanceMetrics(demoStats));
    
    if (onMetricsUpdate) {
      onMetricsUpdate(demoStats);
    }
  };

  const generateRealTimeMetrics = (stats: DemoStats): RealTimeMetric[] => {
    return [
      {
        name: 'Active Users',
        value: Math.floor(stats.totalPatients * 0.7) + Math.floor(Math.random() * 5),
        change: Math.random() * 10 - 5,
        trend: Math.random() > 0.5 ? 'up' : 'stable',
        icon: <Users className="h-4 w-4" />,
        color: 'blue'
      },
      {
        name: 'AI Analyses/min',
        value: Math.floor(Math.random() * 20) + 5,
        change: Math.random() * 5 - 2,
        trend: Math.random() > 0.3 ? 'up' : 'stable',
        icon: <Brain className="h-4 w-4" />,
        color: 'purple'
      },
      {
        name: 'Success Rate',
        value: stats.accuracy,
        change: Math.random() * 2 - 1,
        trend: 'up',
        icon: <Target className="h-4 w-4" />,
        color: 'green'
      },
      {
        name: 'Response Time',
        value: stats.responseTime,
        change: (Math.random() * 20 - 10),
        trend: Math.random() > 0.6 ? 'down' : 'stable',
        icon: <Zap className="h-4 w-4" />,
        color: 'orange'
      }
    ];
  };

  const generatePerformanceMetrics = (stats: DemoStats): PerformanceMetric[] => {
    return [
      {
        category: 'AI Performance',
        metric: 'Prediction Accuracy',
        value: stats.predictionAccuracy,
        target: 95,
        status: stats.predictionAccuracy >= 95 ? 'excellent' : stats.predictionAccuracy >= 90 ? 'good' : 'fair',
        improvement: '+2.3% vs last month'
      },
      {
        category: 'AI Performance',
        metric: 'Emotional Analysis',
        value: stats.emotionalAccuracy,
        target: 90,
        status: stats.emotionalAccuracy >= 95 ? 'excellent' : stats.emotionalAccuracy >= 88 ? 'good' : 'fair',
        improvement: '+1.8% vs last month'
      },
      {
        category: 'System Performance',
        metric: 'System Uptime',
        value: stats.systemUptime,
        target: 99,
        status: stats.systemUptime >= 99.8 ? 'excellent' : stats.systemUptime >= 99.5 ? 'good' : 'fair',
        improvement: '+0.2% vs last month'
      },
      {
        category: 'User Experience',
        metric: 'User Satisfaction',
        value: stats.satisfaction,
        target: 90,
        status: stats.satisfaction >= 95 ? 'excellent' : stats.satisfaction >= 85 ? 'good' : 'fair',
        improvement: '+3.1% vs last month'
      },
      {
        category: 'Business Impact',
        metric: 'Cost Savings',
        value: stats.costSavings,
        target: 20000,
        status: stats.costSavings >= 20000 ? 'excellent' : stats.costSavings >= 15000 ? 'good' : 'fair',
        improvement: '+$2,450 vs last month'
      },
      {
        category: 'Business Impact',
        metric: 'Time Saved',
        value: stats.timeSaved,
        target: 30,
        status: stats.timeSaved >= 35 ? 'excellent' : stats.timeSaved >= 25 ? 'good' : 'fair',
        improvement: '+5.2 hours vs last month'
      }
    ];
  };

  const updateRealTimeMetrics = () => {
    if (stats) {
      const updatedMetrics = realTimeMetrics.map(metric => ({
        ...metric,
        value: metric.name === 'Active Users' ? 
          Math.max(1, metric.value + (Math.random() * 4 - 2)) :
          metric.name === 'AI Analyses/min' ?
          Math.max(1, metric.value + (Math.random() * 6 - 3)) :
          metric.name === 'Success Rate' ?
          Math.min(100, Math.max(80, metric.value + (Math.random() * 2 - 1))) :
          Math.max(10, metric.value + (Math.random() * 20 - 10))
      }));
      
      setRealTimeMetrics(updatedMetrics);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800';
      case 'good': return 'bg-blue-100 text-blue-800';
      case 'fair': return 'bg-yellow-100 text-yellow-800';
      case 'poor': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatNumber = (num: number, decimals: number = 0): string => {
    return num.toFixed(decimals);
  };

  const formatCurrency = (num: number): string => {
    return `$${num.toLocaleString()}`;
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-3 w-3 text-green-600" />;
      case 'down': return <TrendingDown className="h-3 w-3 text-red-600" />;
      default: return <Activity className="h-3 w-3 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Live Demo Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-purple-600" />
              Live Demo Metrics Dashboard
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-600">Live</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                onClick={() => setShowLiveDemo(!showLiveDemo)}
                variant={showLiveDemo ? "default" : "outline"}
                size="sm"
              >
                {showLiveDemo ? "Stop Demo" : "Start Live Demo"}
              </Button>
              <div className="text-sm text-muted-foreground">
                Updated {new Date().toLocaleTimeString()}
              </div>
            </div>
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Patients</p>
                <p className="text-2xl font-bold">{stats?.totalPatients || 0}</p>
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  <span>+12%</span>
                </div>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">AI Accuracy</p>
                <p className="text-2xl font-bold">{stats?.accuracy ? formatNumber(stats.accuracy, 1) : 0}%</p>
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  <span>+2.3%</span>
                </div>
              </div>
              <Brain className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Cost Savings</p>
                <p className="text-2xl font-bold">{stats?.costSavings ? formatCurrency(stats.costSavings) : '$0'}</p>
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  <span>+18%</span>
                </div>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Time Saved</p>
                <p className="text-2xl font-bold">{stats?.timeSaved ? formatNumber(stats.timeSaved) : 0}h</p>
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  <span>+25%</span>
                </div>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real-Time Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-green-600" />
            Real-Time System Metrics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {realTimeMetrics.map((metric, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {metric.icon}
                    <span className="font-medium text-sm">{metric.name}</span>
                  </div>
                  {getTrendIcon(metric.trend)}
                </div>
                <div className="text-2xl font-bold mb-1">
                  {metric.name === 'Response Time' ? 
                    `${formatNumber(metric.value)}ms` :
                    metric.name === 'Success Rate' ?
                    `${formatNumber(metric.value)}%` :
                    formatNumber(metric.value)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {metric.change > 0 ? '+' : ''}{formatNumber(metric.change, 1)}%
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-600" />
            Performance Metrics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {performanceMetrics.map((metric, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="text-sm text-muted-foreground">{metric.category}</div>
                    <div className="font-medium">{metric.metric}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold">
                      {metric.metric.includes('Cost') || metric.metric.includes('Time') ?
                        metric.metric.includes('Cost') ? formatCurrency(metric.value) : `${formatNumber(metric.value)}h` :
                        `${formatNumber(metric.value)}%`}
                    </div>
                    <Badge className={getStatusColor(metric.status)}>
                      {metric.status}
                    </Badge>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{formatNumber(metric.value)}{metric.metric.includes('Cost') || metric.metric.includes('Time') ? '' : '%'} / {metric.metric.includes('Cost') ? formatCurrency(metric.target) : metric.metric.includes('Time') ? `${metric.target}h` : `${metric.target}%`}</span>
                  </div>
                  <Progress 
                    value={metric.metric.includes('Cost') || metric.metric.includes('Time') ? 
                      Math.min(100, (metric.value / metric.target) * 100) :
                      metric.value
                    } 
                    className="h-2" 
                  />
                  <div className="text-xs text-green-600">{metric.improvement}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Capabilities Showcase */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-600" />
            AI Capabilities Impact
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Mic className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Voice Analysis</h3>
              <p className="text-sm text-gray-600 mb-3">Real-time speech-to-text with emotional intelligence</p>
              <div className="text-2xl font-bold text-purple-600">
                {stats?.aiAnalyses ? formatNumber(stats.aiAnalyses) : 0}+
              </div>
              <div className="text-xs text-muted-foreground">Analyses performed</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Smart Documents</h3>
              <p className="text-sm text-gray-600 mb-3">Automated insurance documentation generation</p>
              <div className="text-2xl font-bold text-blue-600">
                {stats?.documentsGenerated ? formatNumber(stats.documentsGenerated) : 0}+
              </div>
              <div className="text-xs text-muted-foreground">Documents created</div>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Emotional AI</h3>
              <p className="text-sm text-gray-600 mb-3">Advanced emotional intelligence and sentiment analysis</p>
              <div className="text-2xl font-bold text-green-600">
                {stats?.emotionalAccuracy ? formatNumber(stats.emotionalAccuracy, 1) : 0}%
              </div>
              <div className="text-xs text-muted-foreground">Accuracy rate</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-blue-600" />
              System Statistics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-xl font-bold text-blue-600">
                  {stats?.systemUptime ? formatNumber(stats.systemUptime, 1) : 0}%
                </div>
                <div className="text-xs text-blue-800">System Uptime</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-xl font-bold text-green-600">
                  {stats?.responseTime ? formatNumber(stats.responseTime) : 0}ms
                </div>
                <div className="text-xs text-green-800">Response Time</div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-xl font-bold text-purple-600">
                  {stats?.dataProcessed ? formatNumber(stats.dataProcessed) : 0}MB
                </div>
                <div className="text-xs text-purple-800">Data Processed</div>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <div className="text-xl font-bold text-orange-600">
                  {stats?.userEngagement ? formatNumber(stats.userEngagement, 1) : 0}%
                </div>
                <div className="text-xs text-orange-800">User Engagement</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-yellow-600" />
              User Achievements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <div className="text-xl font-bold text-yellow-600">
                  {stats?.achievementsUnlocked ? formatNumber(stats.achievementsUnlocked) : 0}
                </div>
                <div className="text-xs text-yellow-800">Achievements</div>
              </div>
              <div className="text-center p-3 bg-red-50 rounded-lg">
                <div className="text-xl font-bold text-red-600">
                  {stats?.recordingsMade ? formatNumber(stats.recordingsMade) : 0}
                </div>
                <div className="text-xs text-red-800">Recordings</div>
              </div>
              <div className="text-center p-3 bg-indigo-50 rounded-lg">
                <div className="text-xl font-bold text-indigo-600">
                  {stats?.complianceScore ? formatNumber(stats.complianceScore, 1) : 0}%
                </div>
                <div className="text-xs text-indigo-800">Compliance</div>
              </div>
              <div className="text-center p-3 bg-pink-50 rounded-lg">
                <div className="text-xl font-bold text-pink-600">
                  {stats?.satisfaction ? formatNumber(stats.satisfaction, 1) : 0}%
                </div>
                <div className="text-xs text-pink-800">Satisfaction</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Platform Integration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-green-600" />
            Platform Integration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <Monitor className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <div className="font-medium">Web Platform</div>
              <div className="text-xs text-muted-foreground">Full access</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Smartphone className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <div className="font-medium">Mobile App</div>
              <div className="text-xs text-muted-foreground">iOS & Android</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Headphones className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <div className="font-medium">Voice API</div>
              <div className="text-xs text-muted-foreground">Real-time</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Wifi className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <div className="font-medium">Cloud Sync</div>
              <div className="text-xs text-muted-foreground">Instant</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Demo Call to Action */}
      <Card>
        <CardContent className="text-center py-8">
          <Rocket className="h-16 w-16 mx-auto mb-4 text-purple-600" />
          <h2 className="text-2xl font-bold mb-2">Ready to Transform Your Practice?</h2>
          <p className="text-gray-600 mb-6">
            Join thousands of therapists already using MasarAI to deliver better care and save time.
          </p>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">94%</div>
              <div className="text-sm text-gray-600">Accuracy Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">75%</div>
              <div className="text-sm text-gray-600">Time Saved</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">$25k</div>
              <div className="text-sm text-gray-600">Avg Savings</div>
            </div>
          </div>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
              <Sparkles className="h-4 w-4 mr-2" />
              Start Free Trial
            </Button>
            <Button variant="outline" size="lg">
              <ThumbsUp className="h-4 w-4 mr-2" />
              Schedule Demo
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}