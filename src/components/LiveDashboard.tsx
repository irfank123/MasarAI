'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  Target,
  Clock,
  Award,
  AlertCircle,
  CheckCircle,
  BarChart3,
  Users,
  Brain,
  Heart,
  Star,
  Sparkles,
  Timer,
  Gauge
} from 'lucide-react';
import { ProgressMetric } from '@/lib/types';

interface LiveDashboardProps {
  progressData: ProgressMetric[];
  patientId: string;
  onRealTimeUpdate?: (metrics: LiveMetrics) => void;
}

interface LiveMetrics {
  overallProgress: number;
  sessionCount: number;
  averageImprovement: number;
  activeSkillAreas: string[];
  riskLevel: 'low' | 'medium' | 'high';
  engagementScore: number;
  lastSessionDate: string;
  weeklyProgress: number;
  milestoneProgress: number;
}

interface RealTimeIndicator {
  id: string;
  title: string;
  value: number;
  target: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  status: 'excellent' | 'good' | 'fair' | 'poor';
  icon: React.ReactNode;
  color: string;
}

interface LiveSession {
  id: string;
  patientId: string;
  startTime: string;
  duration: number;
  activities: string[];
  progress: number;
  status: 'active' | 'completed' | 'paused';
}

export default function LiveDashboard({ 
  progressData, 
  patientId, 
  onRealTimeUpdate 
}: LiveDashboardProps) {
  const [liveMetrics, setLiveMetrics] = useState<LiveMetrics | null>(null);
  const [realTimeIndicators, setRealTimeIndicators] = useState<RealTimeIndicator[]>([]);
  const [liveSessions, setLiveSessions] = useState<LiveSession[]>([]);
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    calculateLiveMetrics();
    setupRealTimeUpdates();
    
    return () => {
      if (updateInterval) {
        clearInterval(updateInterval);
      }
    };
  }, [progressData]);

  let updateInterval: NodeJS.Timeout;

  const setupRealTimeUpdates = () => {
    // Update metrics every 5 seconds for demo purposes
    updateInterval = setInterval(() => {
      calculateLiveMetrics();
      setLastUpdate(new Date());
    }, 5000);
  };

  const calculateLiveMetrics = () => {
    setIsUpdating(true);
    
    try {
      const metrics = calculateMetrics(progressData);
      setLiveMetrics(metrics);
      
      const indicators = generateRealTimeIndicators(metrics);
      setRealTimeIndicators(indicators);
      
      // Simulate live sessions
      const sessions = generateLiveSessions(patientId);
      setLiveSessions(sessions);
      
      if (onRealTimeUpdate) {
        onRealTimeUpdate(metrics);
      }
    } catch (error) {
      console.error('Error calculating live metrics:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const calculateMetrics = (data: ProgressMetric[]): LiveMetrics => {
    if (data.length === 0) {
      return {
        overallProgress: 0,
        sessionCount: 0,
        averageImprovement: 0,
        activeSkillAreas: [],
        riskLevel: 'low',
        engagementScore: 0,
        lastSessionDate: '',
        weeklyProgress: 0,
        milestoneProgress: 0
      };
    }

    // Calculate overall progress
    const overallProgress = data.reduce((sum, metric) => sum + metric.score, 0) / data.length;
    
    // Count unique sessions (by date)
    const uniqueDates = [...new Set(data.map(metric => metric.date))];
    const sessionCount = uniqueDates.length;
    
    // Calculate average improvement
    const sortedData = data.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const recentScores = sortedData.slice(-3);
    const olderScores = sortedData.slice(-6, -3);
    
    let averageImprovement = 0;
    if (olderScores.length > 0) {
      const recentAvg = recentScores.reduce((sum, m) => sum + m.score, 0) / recentScores.length;
      const olderAvg = olderScores.reduce((sum, m) => sum + m.score, 0) / olderScores.length;
      averageImprovement = recentAvg - olderAvg;
    }
    
    // Get active skill areas
    const activeSkillAreas = [...new Set(data.map(metric => metric.skillArea))];
    
    // Determine risk level
    let riskLevel: 'low' | 'medium' | 'high' = 'low';
    if (overallProgress < -0.3) riskLevel = 'high';
    else if (overallProgress < 0) riskLevel = 'medium';
    
    // Calculate engagement score (simulated)
    const engagementScore = Math.min(100, Math.max(0, (overallProgress + 1) * 50 + Math.random() * 20));
    
    // Get last session date
    const lastSessionDate = sortedData[sortedData.length - 1]?.date || '';
    
    // Calculate weekly progress
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const recentData = data.filter(metric => new Date(metric.date) >= oneWeekAgo);
    const weeklyProgress = recentData.length > 0 ? 
      recentData.reduce((sum, metric) => sum + metric.score, 0) / recentData.length : 0;
    
    // Calculate milestone progress (simulated)
    const milestoneProgress = Math.min(100, (overallProgress + 1) * 50);
    
    return {
      overallProgress,
      sessionCount,
      averageImprovement,
      activeSkillAreas,
      riskLevel,
      engagementScore,
      lastSessionDate,
      weeklyProgress,
      milestoneProgress
    };
  };

  const generateRealTimeIndicators = (metrics: LiveMetrics): RealTimeIndicator[] => {
    return [
      {
        id: 'progress',
        title: 'Overall Progress',
        value: (metrics.overallProgress + 1) * 50,
        target: 100,
        unit: '%',
        trend: metrics.averageImprovement > 0 ? 'up' : metrics.averageImprovement < 0 ? 'down' : 'stable',
        status: metrics.overallProgress > 0.5 ? 'excellent' : metrics.overallProgress > 0 ? 'good' : metrics.overallProgress > -0.5 ? 'fair' : 'poor',
        icon: <TrendingUp className="h-4 w-4" />,
        color: 'blue'
      },
      {
        id: 'engagement',
        title: 'Engagement Score',
        value: metrics.engagementScore,
        target: 100,
        unit: '%',
        trend: 'stable',
        status: metrics.engagementScore > 80 ? 'excellent' : metrics.engagementScore > 60 ? 'good' : metrics.engagementScore > 40 ? 'fair' : 'poor',
        icon: <Heart className="h-4 w-4" />,
        color: 'red'
      },
      {
        id: 'sessions',
        title: 'Session Frequency',
        value: metrics.sessionCount,
        target: 10,
        unit: 'sessions',
        trend: 'up',
        status: metrics.sessionCount > 8 ? 'excellent' : metrics.sessionCount > 5 ? 'good' : metrics.sessionCount > 2 ? 'fair' : 'poor',
        icon: <Clock className="h-4 w-4" />,
        color: 'green'
      },
      {
        id: 'milestones',
        title: 'Milestone Progress',
        value: metrics.milestoneProgress,
        target: 100,
        unit: '%',
        trend: metrics.averageImprovement > 0 ? 'up' : 'stable',
        status: metrics.milestoneProgress > 80 ? 'excellent' : metrics.milestoneProgress > 60 ? 'good' : metrics.milestoneProgress > 40 ? 'fair' : 'poor',
        icon: <Target className="h-4 w-4" />,
        color: 'purple'
      }
    ];
  };

  const generateLiveSessions = (patientId: string): LiveSession[] => {
    // Simulate some live sessions for demo
    const now = new Date();
    const sessions: LiveSession[] = [];
    
    // Add a current active session
    sessions.push({
      id: `session-${Date.now()}`,
      patientId,
      startTime: now.toISOString(),
      duration: Math.floor(Math.random() * 30) + 10,
      activities: ['Fine Motor Skills', 'Speech Therapy'],
      progress: Math.random() * 100,
      status: 'active'
    });
    
    // Add some recent completed sessions
    for (let i = 1; i <= 3; i++) {
      const sessionTime = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      sessions.push({
        id: `session-${Date.now() - i}`,
        patientId,
        startTime: sessionTime.toISOString(),
        duration: Math.floor(Math.random() * 20) + 15,
        activities: ['Gross Motor', 'Social Skills'],
        progress: 100,
        status: 'completed'
      });
    }
    
    return sessions;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800 border-green-200';
      case 'good': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'fair': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'poor': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSessionStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'completed': return 'bg-blue-500';
      case 'paused': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <div className="space-y-6">
      {/* Live Status Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-green-600" />
              Live Dashboard
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-600">Live</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Timer className="h-4 w-4" />
              <span>Updated {formatTimeAgo(lastUpdate)}</span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {liveMetrics ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {Math.round((liveMetrics.overallProgress + 1) * 50)}%
                </div>
                <div className="text-sm text-blue-800">Overall Progress</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{liveMetrics.sessionCount}</div>
                <div className="text-sm text-green-800">Total Sessions</div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {liveMetrics.averageImprovement > 0 ? '+' : ''}{liveMetrics.averageImprovement.toFixed(2)}
                </div>
                <div className="text-sm text-purple-800">Avg Improvement</div>
              </div>
              <div className="text-center p-3 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{Math.round(liveMetrics.engagementScore)}%</div>
                <div className="text-sm text-red-800">Engagement</div>
              </div>
            </div>
          ) : (
            <div className="text-center py-4">
              <Activity className="h-8 w-8 mx-auto mb-2 animate-pulse text-gray-400" />
              <p className="text-gray-500">Initializing live metrics...</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Real-Time Indicators */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gauge className="h-5 w-5 text-purple-600" />
            Real-Time Indicators
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {realTimeIndicators.map((indicator) => (
              <div key={indicator.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {indicator.icon}
                    <span className="font-medium">{indicator.title}</span>
                  </div>
                  <Badge className={getStatusColor(indicator.status)}>
                    {indicator.status}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>{indicator.value.toFixed(1)}{indicator.unit}</span>
                    <span className="text-muted-foreground">Target: {indicator.target}{indicator.unit}</span>
                  </div>
                  <Progress 
                    value={(indicator.value / indicator.target) * 100} 
                    className="h-2"
                  />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{Math.round((indicator.value / indicator.target) * 100)}% of target</span>
                    <div className="flex items-center gap-1">
                      {indicator.trend === 'up' && <TrendingUp className="h-3 w-3 text-green-600" />}
                      {indicator.trend === 'down' && <TrendingDown className="h-3 w-3 text-red-600" />}
                      <span>{indicator.trend}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Live Sessions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            Active Sessions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {liveSessions.map((session) => (
              <div key={session.id} className="border rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getSessionStatusColor(session.status)}`}></div>
                    <span className="font-medium capitalize">{session.status}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {session.duration} minutes
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">
                    {new Date(session.startTime).toLocaleTimeString()}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    {session.activities.map((activity, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {activity}
                      </Badge>
                    ))}
                  </div>
                  
                  {session.status === 'active' && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span>Progress</span>
                        <span>{Math.round(session.progress)}%</span>
                      </div>
                      <Progress value={session.progress} className="h-2" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Risk Assessment */}
      {liveMetrics && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-orange-600" />
              Risk Assessment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-medium">Risk Level</span>
                <Badge className={getRiskColor(liveMetrics.riskLevel)}>
                  {liveMetrics.riskLevel.toUpperCase()}
                </Badge>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Brain className="h-4 w-4" />
                <span>AI-Powered Assessment</span>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-blue-600" />
                <span className="font-medium text-sm">Active Skill Areas</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {liveMetrics.activeSkillAreas.map((area, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {area}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-yellow-600" />
            Recent Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-3 bg-yellow-50 rounded-lg">
              <Star className="h-8 w-8 mx-auto mb-2 text-yellow-600" />
              <div className="font-medium">Progress Champion</div>
              <div className="text-sm text-yellow-800">5+ sessions this week</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <Zap className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <div className="font-medium">Quick Learner</div>
              <div className="text-sm text-blue-800">Rapid improvement</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <Heart className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <div className="font-medium">Star Performer</div>
              <div className="text-sm text-green-800">Excellent engagement</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Refresh Button */}
      <Button onClick={calculateLiveMetrics} className="w-full" disabled={isUpdating}>
        {isUpdating ? (
          <>
            <Activity className="h-4 w-4 mr-2 animate-spin" />
            Updating...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4 mr-2" />
            Refresh Live Data
          </>
        )}
      </Button>
    </div>
  );
}