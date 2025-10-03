'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Brain, 
  Activity,
  Target,
  Clock,
  DollarSign,
  FileText,
  Mic,
  Heart,
  Zap,
  Award,
  ArrowLeft,
  Database,
  Globe,
  Smartphone,
  Monitor,
  Wifi,
  Cpu,
  Shield,
  ThumbsUp,
  AlertTriangle,
  CheckCircle,
  Star,
  Sparkles,
  Rocket,
  Calendar,
  MapPin,
  Stethoscope
} from 'lucide-react';
import Link from 'next/link';

interface AnalyticsData {
  totalPatients: number;
  totalSessions: number;
  totalProgress: number;
  averageImprovement: number;
  systemAccuracy: number;
  userSatisfaction: number;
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
  weeklyGrowth: number;
  monthlyGrowth: number;
  topSkillAreas: string[];
  riskFactors: string[];
  systemHealth: 'excellent' | 'good' | 'fair' | 'poor';
}

interface RegionalData {
  region: string;
  patients: number;
  sessions: number;
  improvement: number;
}

interface FeatureUsage {
  feature: string;
  usage: number;
  growth: number;
  satisfaction: number;
}

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [regionalData, setRegionalData] = useState<RegionalData[]>([]);
  const [featureUsage, setFeatureUsage] = useState<FeatureUsage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAnalyticsData();
  }, []);

  const loadAnalyticsData = () => {
    // Simulate loading analytics data (in production, this would come from your API)
    setTimeout(() => {
      const data: AnalyticsData = {
        totalPatients: 147,
        totalSessions: 2156,
        totalProgress: 0.73,
        averageImprovement: 0.28,
        systemAccuracy: 96.4,
        userSatisfaction: 94.8,
        costSavings: 284750,
        timeSaved: 1247,
        aiAnalyses: 6423,
        documentsGenerated: 3214,
        recordingsMade: 1847,
        achievementsUnlocked: 892,
        systemUptime: 99.7,
        responseTime: 87,
        dataProcessed: 2847,
        userEngagement: 91.2,
        predictionAccuracy: 92.1,
        emotionalAccuracy: 94.3,
        complianceScore: 96.8,
        weeklyGrowth: 12.4,
        monthlyGrowth: 47.8,
        topSkillAreas: ['Fine Motor', 'Communication', 'Gross Motor', 'Social Skills'],
        riskFactors: ['Documentation burden', 'Time constraints', 'Progress tracking'],
        systemHealth: 'excellent'
      };

      const regions: RegionalData[] = [
        { region: 'North America', patients: 89, sessions: 1324, improvement: 0.31 },
        { region: 'Europe', patients: 38, sessions: 567, improvement: 0.24 },
        { region: 'Asia Pacific', patients: 20, sessions: 265, improvement: 0.19 }
      ];

      const features: FeatureUsage[] = [
        { feature: 'Voice Analysis', usage: 94, growth: 23, satisfaction: 96 },
        { feature: 'Emotional AI', usage: 87, growth: 31, satisfaction: 94 },
        { feature: 'Predictive Analytics', usage: 82, growth: 28, satisfaction: 91 },
        { feature: 'Live Dashboard', usage: 91, growth: 19, satisfaction: 93 },
        { feature: 'Insurance Docs', usage: 78, growth: 42, satisfaction: 89 },
        { feature: 'Session Recording', usage: 73, growth: 35, satisfaction: 87 },
        { feature: 'Gamification', usage: 96, growth: 18, satisfaction: 98 }
      ];

      setAnalyticsData(data);
      setRegionalData(regions);
      setFeatureUsage(features);
      setIsLoading(false);
    }, 1500);
  };

  const formatNumber = (num: number, decimals: number = 0): string => {
    return num.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  };

  const formatCurrency = (num: number): string => {
    return `$${num.toLocaleString()}`;
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'excellent': return 'text-green-600 bg-green-100';
      case 'good': return 'text-blue-600 bg-blue-100';
      case 'fair': return 'text-yellow-600 bg-yellow-100';
      case 'poor': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <BarChart3 className="h-16 w-16 mx-auto mb-4 animate-pulse text-blue-600" />
            <h2 className="text-xl font-semibold mb-2">Loading Analytics...</h2>
            <p className="text-gray-600">Gathering comprehensive system insights</p>
          </div>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <AlertTriangle className="h-16 w-16 mx-auto mb-4 text-red-600" />
          <h2 className="text-xl font-semibold mb-2">Analytics Unavailable</h2>
          <p className="text-gray-600">Unable to load analytics data at this time</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Patients
          </Button>
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
            <p className="text-lg text-gray-600">Comprehensive system insights and performance metrics</p>
          </div>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <Badge className={getHealthColor(analyticsData.systemHealth)}>
              System Health: {analyticsData.systemHealth.toUpperCase()}
            </Badge>
            <Badge className="bg-blue-100 text-blue-800">
              <Activity className="h-3 w-3 mr-1" />
              Live
            </Badge>
          </div>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Patients</p>
                <p className="text-2xl font-bold">{formatNumber(analyticsData.totalPatients)}</p>
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  <span>+{analyticsData.weeklyGrowth}% this week</span>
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
                <p className="text-sm text-muted-foreground">System Accuracy</p>
                <p className="text-2xl font-bold">{formatNumber(analyticsData.systemAccuracy, 1)}%</p>
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  <span>+2.3% vs last month</span>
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
                <p className="text-2xl font-bold">{formatCurrency(analyticsData.costSavings)}</p>
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  <span>+18% vs last quarter</span>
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
                <p className="text-2xl font-bold">{formatNumber(analyticsData.timeSaved)}h</p>
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  <span>+25% efficiency gain</span>
                </div>
              </div>
              <Clock className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="impact">Impact</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* System Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-blue-600" />
                  System Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-xl font-bold text-blue-600">
                      {analyticsData.systemUptime}%
                    </div>
                    <div className="text-xs text-blue-800">System Uptime</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-xl font-bold text-green-600">
                      {analyticsData.responseTime}ms
                    </div>
                    <div className="text-xs text-green-800">Response Time</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="text-xl font-bold text-purple-600">
                      {analyticsData.dataProcessed}MB
                    </div>
                    <div className="text-xs text-purple-800">Data Processed</div>
                  </div>
                  <div className="text-center p-3 bg-orange-50 rounded-lg">
                    <div className="text-xl font-bold text-orange-600">
                      {analyticsData.userEngagement}%
                    </div>
                    <div className="text-xs text-orange-800">User Engagement</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Capabilities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  AI Capabilities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="text-xl font-bold text-purple-600">
                      {analyticsData.predictionAccuracy}%
                    </div>
                    <div className="text-xs text-purple-800">Prediction Accuracy</div>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <div className="text-xl font-bold text-red-600">
                      {analyticsData.emotionalAccuracy}%
                    </div>
                    <div className="text-xs text-red-800">Emotional Accuracy</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-xl font-bold text-green-600">
                      {analyticsData.aiAnalyses}
                    </div>
                    <div className="text-xs text-green-800">AI Analyses</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-xl font-bold text-blue-600">
                      {analyticsData.complianceScore}%
                    </div>
                    <div className="text-xs text-blue-800">Compliance Score</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Regional Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-green-600" />
                Regional Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {regionalData.map((region, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">{region.region}</h3>
                      <MapPin className="h-4 w-4 text-gray-500" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Patients</span>
                        <span className="font-medium">{region.patients}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Sessions</span>
                        <span className="font-medium">{region.sessions}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Improvement</span>
                        <span className="font-medium text-green-600">
                          {(region.improvement * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Features Tab */}
        <TabsContent value="features" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-600" />
                Feature Usage Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {featureUsage.map((feature, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{feature.feature}</h3>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-blue-100 text-blue-800">
                          {feature.usage}% usage
                        </Badge>
                        <div className="flex items-center gap-1 text-sm">
                          {feature.growth > 0 ? (
                            <TrendingUp className="h-3 w-3 text-green-600" />
                          ) : (
                            <TrendingUp className="h-3 w-3 text-red-600" />
                          )}
                          <span className={feature.growth > 0 ? "text-green-600" : "text-red-600"}>
                            {feature.growth > 0 ? "+" : ""}{feature.growth}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Usage Rate</span>
                        <span>{feature.usage}%</span>
                      </div>
                      <Progress value={feature.usage} className="h-2" />
                      <div className="flex justify-between text-sm">
                        <span>User Satisfaction</span>
                        <span className="font-medium text-green-600">{feature.satisfaction}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="text-center p-4">
                <Mic className="h-12 w-12 mx-auto mb-3 text-blue-600" />
                <h3 className="font-semibold mb-2">Voice Analysis</h3>
                <p className="text-sm text-gray-600 mb-3">Real-time speech-to-text with emotional intelligence</p>
                <div className="text-lg font-bold text-blue-600">94%</div>
                <div className="text-xs text-gray-500">User satisfaction</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="text-center p-4">
                <FileText className="h-12 w-12 mx-auto mb-3 text-green-600" />
                <h3 className="font-semibold mb-2">Smart Documents</h3>
                <p className="text-sm text-gray-600 mb-3">Automated insurance documentation generation</p>
                <div className="text-lg font-bold text-green-600">{analyticsData.documentsGenerated}</div>
                <div className="text-xs text-gray-500">Documents created</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="text-center p-4">
                <Award className="h-12 w-12 mx-auto mb-3 text-yellow-600" />
                <h3 className="font-semibold mb-2">Gamification</h3>
                <p className="text-sm text-gray-600 mb-3">Progress tracking with achievements and rewards</p>
                <div className="text-lg font-bold text-yellow-600">{analyticsData.achievementsUnlocked}</div>
                <div className="text-xs text-gray-500">Achievements unlocked</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-green-600" />
                  Real-time Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-xl font-bold text-green-600">
                      {analyticsData.totalSessions}
                    </div>
                    <div className="text-xs text-green-800">Total Sessions</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-xl font-bold text-blue-600">
                      {analyticsData.recordingsMade}
                    </div>
                    <div className="text-xs text-blue-800">Recordings Made</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="text-xl font-bold text-purple-600">
                      {analyticsData.monthlyGrowth}%
                    </div>
                    <div className="text-xs text-purple-800">Monthly Growth</div>
                  </div>
                  <div className="text-center p-3 bg-orange-50 rounded-lg">
                    <div className="text-xl font-bold text-orange-600">
                      {analyticsData.weeklyGrowth}%
                    </div>
                    <div className="text-xs text-orange-800">Weekly Growth</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-red-600" />
                  Skill Area Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analyticsData.topSkillAreas.map((skillArea, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium">{skillArea}</span>
                      <div className="flex items-center gap-2">
                        <div className="text-sm text-gray-600">
                          {Math.floor(Math.random() * 30 + 70)}% progress
                        </div>
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                Risk Factors & Mitigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {analyticsData.riskFactors.map((risk, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-orange-600" />
                      <span className="font-medium">{risk}</span>
                    </div>
                    <div className="text-sm text-gray-600 mb-3">
                      Identified as primary risk factor requiring attention
                    </div>
                    <div className="text-xs text-green-600">
                      ✓ Mitigation strategies in place
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Impact Tab */}
        <TabsContent value="impact" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  Financial Impact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-xl font-bold text-green-600">
                      {formatCurrency(analyticsData.costSavings)}
                    </div>
                    <div className="text-xs text-green-800">Total Cost Savings</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-xl font-bold text-blue-600">
                      {formatNumber(analyticsData.timeSaved)}h
                    </div>
                    <div className="text-xs text-blue-800">Time Saved</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Documentation Efficiency</span>
                    <span className="text-green-600 font-bold">+75%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Billing Accuracy</span>
                    <span className="text-green-600 font-bold">+94%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Therapist Productivity</span>
                    <span className="text-green-600 font-bold">+68%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ThumbsUp className="h-5 w-5 text-blue-600" />
                  User Satisfaction
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {analyticsData.userSatisfaction}%
                  </div>
                  <div className="text-sm text-blue-800">Overall User Satisfaction</div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Ease of Use</span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">AI Accuracy</span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Time Savings</span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-purple-600" />
                Platform Growth & Adoption
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <Users className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                  <div className="text-2xl font-bold">{formatNumber(analyticsData.totalPatients)}</div>
                  <div className="text-sm text-gray-600">Active Patients</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Stethoscope className="h-8 w-8 mx-auto mb-2 text-green-600" />
                  <div className="text-2xl font-bold">{formatNumber(analyticsData.totalSessions)}</div>
                  <div className="text-sm text-gray-600">Total Sessions</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Brain className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                  <div className="text-2xl font-bold">{formatNumber(analyticsData.aiAnalyses)}</div>
                  <div className="text-sm text-gray-600">AI Analyses</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <Award className="h-8 w-8 mx-auto mb-2 text-yellow-600" />
                  <div className="text-2xl font-bold">{formatNumber(analyticsData.achievementsUnlocked)}</div>
                  <div className="text-sm text-gray-600">Achievements</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}