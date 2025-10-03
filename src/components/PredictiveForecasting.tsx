'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Calendar, 
  Brain,
  Zap,
  Award,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  Activity
} from 'lucide-react';
import { ProgressMetric } from '@/lib/types';

interface PredictiveForecastingProps {
  progressData: ProgressMetric[];
  patientId: string;
  onForecastUpdate?: (forecast: ProgressForecast) => void;
}

interface ProgressForecast {
  overallTrajectory: 'accelerating' | 'maintaining' | 'declining' | 'plateaued';
  predictedMilestones: PredictedMilestone[];
  riskFactors: string[];
  recommendations: string[];
  confidenceLevel: number;
  timeToNextMilestone: number; // days
  successProbability: number; // percentage
  skillAreaForecasts: SkillAreaForecast[];
}

interface PredictedMilestone {
  skillArea: string;
  milestone: string;
  predictedDate: string;
  confidence: number;
  difficulty: 'easy' | 'moderate' | 'challenging';
}

interface SkillAreaForecast {
  skillArea: string;
  currentScore: number;
  predictedScore: number;
  trend: 'improving' | 'stable' | 'declining';
  timeToTarget: number; // days
  confidence: number;
}

interface ForecastVisualization {
  week: number;
  actual?: number;
  predicted: number;
  confidence: number;
}

export default function PredictiveForecasting({ 
  progressData, 
  patientId, 
  onForecastUpdate 
}: PredictiveForecastingProps) {
  const [forecast, setForecast] = useState<ProgressForecast | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [forecastVisualization, setForecastVisualization] = useState<ForecastVisualization[]>([]);
  const [selectedSkillArea, setSelectedSkillArea] = useState<string>('all');

  useEffect(() => {
    if (progressData.length >= 3) {
      generatePredictiveForecast();
    }
  }, [progressData]);

  const generatePredictiveForecast = async () => {
    setIsAnalyzing(true);
    
    try {
      // Simulate ML-based forecasting (in production, use z-ai-web-dev-sdk with ML models)
      const forecastData = await performMLForecasting(progressData);
      setForecast(forecastData);
      
      // Generate visualization data
      const visualizationData = generateVisualizationData(progressData, forecastData);
      setForecastVisualization(visualizationData);
      
      if (onForecastUpdate) {
        onForecastUpdate(forecastData);
      }
    } catch (error) {
      console.error('Error generating predictive forecast:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const performMLForecasting = async (data: ProgressMetric[]): Promise<ProgressForecast> => {
    // Group data by skill area
    const skillAreaData = data.reduce((acc, metric) => {
      if (!acc[metric.skillArea]) {
        acc[metric.skillArea] = [];
      }
      acc[metric.skillArea].push(metric);
      return acc;
    }, {} as Record<string, ProgressMetric[]>);

    // Calculate trends for each skill area
    const skillAreaForecasts: SkillAreaForecast[] = Object.entries(skillAreaData).map(([skillArea, metrics]) => {
      const sortedMetrics = metrics.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      const currentScore = sortedMetrics[sortedMetrics.length - 1]?.score || 0;
      
      // Simple linear regression for trend analysis
      const trend = calculateTrend(sortedMetrics);
      const predictedScore = calculatePredictedScore(sortedMetrics, trend);
      const timeToTarget = calculateTimeToTarget(sortedMetrics, predictedScore);
      const confidence = calculateConfidence(sortedMetrics, trend);
      
      return {
        skillArea,
        currentScore,
        predictedScore,
        trend,
        timeToTarget,
        confidence
      };
    });

    // Calculate overall trajectory
    const avgTrend = skillAreaForecasts.reduce((sum, forecast) => {
      const trendValue = forecast.trend === 'improving' ? 1 : forecast.trend === 'declining' ? -1 : 0;
      return sum + trendValue;
    }, 0) / skillAreaForecasts.length;

    let overallTrajectory: 'accelerating' | 'maintaining' | 'declining' | 'plateaued' = 'maintaining';
    if (avgTrend > 0.5) overallTrajectory = 'accelerating';
    else if (avgTrend < -0.5) overallTrajectory = 'declining';
    else if (Math.abs(avgTrend) <= 0.1) overallTrajectory = 'plateaued';

    // Generate predicted milestones
    const predictedMilestones = generatePredictedMilestones(skillAreaForecasts);

    // Identify risk factors
    const riskFactors = identifyRiskFactors(skillAreaForecasts, overallTrajectory);

    // Generate recommendations
    const recommendations = generateForecastRecommendations(skillAreaForecasts, overallTrajectory);

    // Calculate overall metrics
    const avgConfidence = skillAreaForecasts.reduce((sum, f) => sum + f.confidence, 0) / skillAreaForecasts.length;
    const minTimeToTarget = Math.min(...skillAreaForecasts.map(f => f.timeToTarget));
    const successProbability = calculateSuccessProbability(skillAreaForecasts);

    return {
      overallTrajectory,
      predictedMilestones,
      riskFactors,
      recommendations,
      confidenceLevel: avgConfidence,
      timeToNextMilestone: minTimeToTarget,
      successProbability,
      skillAreaForecasts
    };
  };

  const calculateTrend = (metrics: ProgressMetric[]): 'improving' | 'stable' | 'declining' => {
    if (metrics.length < 2) return 'stable';
    
    const sortedMetrics = metrics.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const recentScores = sortedMetrics.slice(-3);
    const olderScores = sortedMetrics.slice(-6, -3);
    
    if (olderScores.length === 0) return 'stable';
    
    const recentAvg = recentScores.reduce((sum, m) => sum + m.score, 0) / recentScores.length;
    const olderAvg = olderScores.reduce((sum, m) => sum + m.score, 0) / olderScores.length;
    
    const difference = recentAvg - olderAvg;
    
    if (difference > 0.1) return 'improving';
    if (difference < -0.1) return 'declining';
    return 'stable';
  };

  const calculatePredictedScore = (metrics: ProgressMetric[], trend: 'improving' | 'stable' | 'declining'): number => {
    if (metrics.length === 0) return 0;
    
    const latestScore = metrics[metrics.length - 1].score;
    const trendMultiplier = trend === 'improving' ? 1.1 : trend === 'declining' ? 0.9 : 1.0;
    
    return Math.min(1, Math.max(-1, latestScore * trendMultiplier));
  };

  const calculateTimeToTarget = (metrics: ProgressMetric[], predictedScore: number): number => {
    // Simplified calculation - in production, use more sophisticated ML models
    const currentScore = metrics[metrics.length - 1]?.score || 0;
    const scoreDifference = Math.abs(predictedScore - currentScore);
    
    // Assume 0.1 score improvement per week on average
    return Math.ceil(scoreDifference / 0.1 * 7);
  };

  const calculateConfidence = (metrics: ProgressMetric[], trend: 'improving' | 'stable' | 'declining'): number => {
    if (metrics.length < 3) return 0.3;
    
    // Calculate consistency of progress
    const scores = metrics.map(m => m.score);
    const variance = scores.reduce((sum, score) => {
      const mean = scores.reduce((s, sc) => s + sc, 0) / scores.length;
      return sum + Math.pow(score - mean, 2);
    }, 0) / scores.length;
    
    // Lower variance = higher confidence
    const consistencyScore = Math.max(0, 1 - variance);
    const dataPointsScore = Math.min(1, metrics.length / 10);
    const trendScore = trend === 'stable' ? 0.8 : 0.6;
    
    return (consistencyScore * 0.4 + dataPointsScore * 0.3 + trendScore * 0.3);
  };

  const generatePredictedMilestones = (skillAreaForecasts: SkillAreaForecast[]): PredictedMilestone[] => {
    const milestones: PredictedMilestone[] = [];
    
    skillAreaForecasts.forEach(forecast => {
      if (forecast.predictedScore > 0.7) { // Only predict milestones for high-performing areas
        const milestoneDate = new Date();
        milestoneDate.setDate(milestoneDate.getDate() + forecast.timeToTarget);
        
        milestones.push({
          skillArea: forecast.skillArea,
          milestone: `Achieve advanced ${forecast.skillArea.toLowerCase()} skills`,
          predictedDate: milestoneDate.toISOString().split('T')[0],
          confidence: forecast.confidence,
          difficulty: forecast.predictedScore > 0.9 ? 'easy' : forecast.predictedScore > 0.8 ? 'moderate' : 'challenging'
        });
      }
    });
    
    return milestones.sort((a, b) => new Date(a.predictedDate).getTime() - new Date(b.predictedDate).getTime());
  };

  const identifyRiskFactors = (skillAreaForecasts: SkillAreaForecast[], trajectory: string): string[] => {
    const riskFactors: string[] = [];
    
    skillAreaForecasts.forEach(forecast => {
      if (forecast.trend === 'declining') {
        riskFactors.push(`${forecast.skillArea} progress is declining - intervention needed`);
      }
      if (forecast.confidence < 0.5) {
        riskFactors.push(`Low confidence in ${forecast.skillArea} predictions - more data needed`);
      }
      if (forecast.timeToTarget > 90) {
        riskFactors.push(`${forecast.skillArea} progress may take longer than expected`);
      }
    });
    
    if (trajectory === 'declining') {
      riskFactors.push('Overall progress trajectory is concerning - comprehensive review recommended');
    }
    
    return riskFactors;
  };

  const generateForecastRecommendations = (skillAreaForecasts: SkillAreaForecast[], trajectory: string): string[] => {
    const recommendations: string[] = [];
    
    skillAreaForecasts.forEach(forecast => {
      if (forecast.trend === 'improving') {
        recommendations.push(`Continue current approach for ${forecast.skillArea} - showing excellent progress`);
      } else if (forecast.trend === 'declining') {
        recommendations.push(`Consider alternative strategies for ${forecast.skillArea} - current approach may need adjustment`);
      } else {
        recommendations.push(`Monitor ${forecast.skillArea} progress closely - consider introducing new activities`);
      }
    });
    
    if (trajectory === 'accelerating') {
      recommendations.push('Consider increasing challenge level to maintain accelerated progress');
    } else if (trajectory === 'plateaued') {
      recommendations.push('Introduce novel activities and approaches to overcome plateau');
    }
    
    return recommendations;
  };

  const calculateSuccessProbability = (skillAreaForecasts: SkillAreaForecast[]): number => {
    const avgConfidence = skillAreaForecasts.reduce((sum, f) => sum + f.confidence, 0) / skillAreaForecasts.length;
    const improvingAreas = skillAreaForecasts.filter(f => f.trend === 'improving').length;
    const improvementRatio = improvingAreas / skillAreaForecasts.length;
    
    return Math.min(100, (avgConfidence * 50 + improvementRatio * 50));
  };

  const generateVisualizationData = (actualData: ProgressMetric[], forecast: ProgressForecast): ForecastVisualization[] => {
    const visualization: ForecastVisualization[] = [];
    const weeks = 12; // Show 12 weeks forecast
    
    // Add actual data points
    actualData.forEach(metric => {
      const weekNumber = Math.floor((new Date().getTime() - new Date(metric.date).getTime()) / (7 * 24 * 60 * 60 * 1000));
      if (weekNumber >= 0 && weekNumber <= weeks) {
        visualization.push({
          week: weekNumber,
          actual: metric.score,
          predicted: metric.score,
          confidence: 1.0
        });
      }
    });
    
    // Add predicted data points
    const avgCurrentScore = actualData.reduce((sum, m) => sum + m.score, 0) / actualData.length;
    const trendMultiplier = forecast.overallTrajectory === 'accelerating' ? 1.2 : 
                           forecast.overallTrajectory === 'declining' ? 0.8 : 1.0;
    
    for (let week = 0; week <= weeks; week++) {
      if (!visualization.find(v => v.week === week)) {
        const predictedScore = avgCurrentScore + (week * 0.05 * trendMultiplier);
        visualization.push({
          week,
          predicted: Math.min(1, Math.max(-1, predictedScore)),
          confidence: Math.max(0.3, 1.0 - (week * 0.05))
        });
      }
    }
    
    return visualization.sort((a, b) => a.week - b.week);
  };

  const getTrajectoryIcon = (trajectory: string) => {
    switch (trajectory) {
      case 'accelerating': return <Zap className="h-5 w-5 text-green-600" />;
      case 'maintaining': return <Activity className="h-5 w-5 text-blue-600" />;
      case 'declining': return <TrendingDown className="h-5 w-5 text-red-600" />;
      default: return <Target className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTrajectoryColor = (trajectory: string) => {
    switch (trajectory) {
      case 'accelerating': return 'bg-green-100 text-green-800 border-green-200';
      case 'maintaining': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'declining': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'challenging': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-600" />
            Predictive Progress Forecasting
          </CardTitle>
        </CardHeader>
        <CardContent>
          {progressData.length < 3 ? (
            <div className="text-center py-8 text-gray-500">
              <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Need at least 3 progress data points to generate predictions</p>
              <p className="text-sm mt-1">Continue analyzing session notes to build prediction model</p>
            </div>
          ) : isAnalyzing ? (
            <div className="flex items-center justify-center py-8">
              <Brain className="h-8 w-8 animate-pulse text-purple-600" />
              <span className="ml-2">Running ML prediction algorithms...</span>
            </div>
          ) : forecast ? (
            <div className="space-y-6">
              {/* Overall Trajectory */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getTrajectoryIcon(forecast.overallTrajectory)}
                  <span className="font-medium">Progress Trajectory</span>
                </div>
                <Badge className={getTrajectoryColor(forecast.overallTrajectory)}>
                  {forecast.overallTrajectory.charAt(0).toUpperCase() + forecast.overallTrajectory.slice(1)}
                </Badge>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{Math.round(forecast.confidenceLevel * 100)}%</div>
                  <div className="text-sm text-purple-800">Confidence</div>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{forecast.timeToNextMilestone}</div>
                  <div className="text-sm text-blue-800">Days to Milestone</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{Math.round(forecast.successProbability)}%</div>
                  <div className="text-sm text-green-800">Success Probability</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">{forecast.predictedMilestones.length}</div>
                  <div className="text-sm text-orange-800">Upcoming Milestones</div>
                </div>
              </div>

              {/* Skill Area Forecasts */}
              <div>
                <h4 className="font-medium mb-3">Skill Area Predictions</h4>
                <div className="space-y-3">
                  {forecast.skillAreaForecasts.map((skillForecast, index) => (
                    <div key={index} className="border rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{skillForecast.skillArea}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant={skillForecast.trend === 'improving' ? 'default' : 'secondary'}>
                            {skillForecast.trend}
                          </Badge>
                          <span className="text-sm text-muted-foreground">{Math.round(skillForecast.confidence * 100)}% confidence</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Current: </span>
                          <span className="font-medium">{skillForecast.currentScore.toFixed(2)}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Predicted: </span>
                          <span className="font-medium">{skillForecast.predictedScore.toFixed(2)}</span>
                        </div>
                      </div>
                      <div className="mt-2">
                        <Progress value={skillForecast.confidence * 100} className="h-2" />
                        <div className="text-xs text-muted-foreground mt-1">
                          Target in {skillForecast.timeToTarget} days
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {/* Predicted Milestones */}
      {forecast?.predictedMilestones && forecast.predictedMilestones.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-green-600" />
              Predicted Milestones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {forecast.predictedMilestones.map((milestone, index) => (
                <div key={index} className="border rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-yellow-600" />
                      <span className="font-medium">{milestone.milestone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getDifficultyColor(milestone.difficulty)}>
                        {milestone.difficulty}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{Math.round(milestone.confidence * 100)}%</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Expected: {new Date(milestone.predictedDate).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Risk Factors */}
      {forecast?.riskFactors && forecast.riskFactors.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Risk Factors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {forecast.riskFactors.map((risk, index) => (
                <div key={index} className="flex items-start gap-2 p-2 bg-red-50 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{risk}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recommendations */}
      {forecast?.recommendations && forecast.recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Strategic Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {forecast.recommendations.map((recommendation, index) => (
                <div key={index} className="flex items-start gap-2 p-2 bg-green-50 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{recommendation}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Re-analyze Button */}
      {progressData.length >= 3 && (
        <Button onClick={generatePredictiveForecast} className="w-full">
          <Brain className="h-4 w-4 mr-2" />
          Update Predictive Forecast
        </Button>
      )}
    </div>
  );
}