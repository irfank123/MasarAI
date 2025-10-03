'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  Brain, 
  Heart, 
  Smile, 
  Frown, 
  Meh, 
  TrendingUp, 
  TrendingDown,
  AlertTriangle,
  Target,
  Lightbulb,
  Activity
} from 'lucide-react';

interface EmotionalIntelligenceProps {
  sessionNotes: string[];
  patientId: string;
  onEmotionalInsights?: (insights: EmotionalInsights) => void;
}

interface EmotionalInsights {
  overallSentiment: 'positive' | 'negative' | 'neutral';
  emotionalTrend: 'improving' | 'declining' | 'stable';
  engagementLevel: number;
  frustrationLevel: number;
  confidenceLevel: number;
  keyEmotions: string[];
  recommendations: string[];
  riskFactors: string[];
  strengths: string[];
}

interface EmotionData {
  emotion: string;
  intensity: number;
  trend: 'up' | 'down' | 'stable';
  description: string;
}

const emotionKeywords = {
  joy: ['happy', 'excited', 'pleased', 'delighted', 'cheerful', 'enthusiastic'],
  frustration: ['frustrated', 'struggling', 'difficult', 'hard', 'challenging', 'upset'],
  anxiety: ['anxious', 'worried', 'nervous', 'scared', 'afraid', 'tense'],
  confidence: ['confident', 'proud', 'successful', 'achieved', 'accomplished', 'mastered'],
  engagement: ['engaged', 'focused', 'attentive', 'interested', 'participating', 'cooperative'],
  fatigue: ['tired', 'exhausted', 'fatigued', 'sleepy', 'drained', 'weary'],
  anger: ['angry', 'mad', 'irritated', 'annoyed', 'upset', 'furious'],
  sadness: ['sad', 'unhappy', 'down', 'depressed', 'disappointed', 'discouraged']
};

export default function EmotionalIntelligence({ 
  sessionNotes, 
  patientId, 
  onEmotionalInsights 
}: EmotionalIntelligenceProps) {
  const [insights, setInsights] = useState<EmotionalInsights | null>(null);
  const [emotionData, setEmotionData] = useState<EmotionData[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [historicalData, setHistoricalData] = useState<any[]>([]);

  useEffect(() => {
    if (sessionNotes.length > 0) {
      analyzeEmotionalIntelligence();
    }
  }, [sessionNotes]);

  const analyzeEmotionalIntelligence = async () => {
    setIsAnalyzing(true);
    
    try {
      // Simulate AI analysis (in production, use z-ai-web-dev-sdk)
      const analysis = await performEmotionalAnalysis(sessionNotes);
      setInsights(analysis);
      setEmotionData(generateEmotionData(analysis));
      
      if (onEmotionalInsights) {
        onEmotionalInsights(analysis);
      }
    } catch (error) {
      console.error('Error analyzing emotional intelligence:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const performEmotionalAnalysis = async (notes: string[]): Promise<EmotionalInsights> => {
    // Combine all notes for analysis
    const allText = notes.join(' ').toLowerCase();
    
    // Calculate emotion scores
    const emotionScores: Record<string, number> = {};
    for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
      emotionScores[emotion] = keywords.reduce((score, keyword) => {
        const regex = new RegExp(keyword, 'gi');
        const matches = allText.match(regex);
        return score + (matches ? matches.length : 0);
      }, 0);
    }
    
    // Determine overall sentiment
    const positiveScore = emotionScores.joy + emotionScores.confidence + emotionScores.engagement;
    const negativeScore = emotionScores.frustration + emotionScores.anxiety + emotionScores.anger + emotionScores.sadness;
    
    let overallSentiment: 'positive' | 'negative' | 'neutral' = 'neutral';
    if (positiveScore > negativeScore * 1.5) {
      overallSentiment = 'positive';
    } else if (negativeScore > positiveScore * 1.5) {
      overallSentiment = 'negative';
    }
    
    // Calculate levels
    const engagementLevel = Math.min(100, (emotionScores.engagement / Math.max(1, notes.length)) * 25);
    const frustrationLevel = Math.min(100, (emotionScores.frustration / Math.max(1, notes.length)) * 25);
    const confidenceLevel = Math.min(100, (emotionScores.confidence / Math.max(1, notes.length)) * 25);
    
    // Determine trend (simplified for demo)
    const emotionalTrend: 'improving' | 'declining' | 'stable' = 
      positiveScore > negativeScore ? 'improving' : negativeScore > positiveScore ? 'declining' : 'stable';
    
    // Get key emotions
    const keyEmotions = Object.entries(emotionScores)
      .filter(([_, score]) => score > 0)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([emotion]) => emotion);
    
    // Generate recommendations
    const recommendations = generateRecommendations(emotionScores, overallSentiment);
    
    // Identify risk factors
    const riskFactors = [];
    if (emotionScores.frustration > emotionScores.confidence * 2) {
      riskFactors.push('High frustration levels may indicate need for approach adjustment');
    }
    if (emotionScores.anxiety > emotionScores.engagement) {
      riskFactors.push('Anxiety may be impacting participation and progress');
    }
    if (emotionScores.fatigue > emotionScores.engagement) {
      riskFactors.push('Fatigue may be affecting session effectiveness');
    }
    
    // Identify strengths
    const strengths = [];
    if (emotionScores.engagement > 0) {
      strengths.push('Good engagement during therapy sessions');
    }
    if (emotionScores.confidence > 0) {
      strengths.push('Building confidence in skills and abilities');
    }
    if (emotionScores.joy > 0) {
      strengths.push('Positive emotional response to therapy activities');
    }
    
    return {
      overallSentiment,
      emotionalTrend,
      engagementLevel,
      frustrationLevel,
      confidenceLevel,
      keyEmotions,
      recommendations,
      riskFactors,
      strengths
    };
  };

  const generateEmotionData = (insights: EmotionalInsights): EmotionData[] => {
    return [
      {
        emotion: 'Engagement',
        intensity: insights.engagementLevel,
        trend: insights.emotionalTrend === 'improving' ? 'up' : 'stable',
        description: 'Level of active participation and focus'
      },
      {
        emotion: 'Confidence',
        intensity: insights.confidenceLevel,
        trend: insights.emotionalTrend === 'improving' ? 'up' : 'stable',
        description: 'Self-assurance and belief in abilities'
      },
      {
        emotion: 'Frustration',
        intensity: insights.frustrationLevel,
        trend: insights.emotionalTrend === 'declining' ? 'up' : 'stable',
        description: 'Level of difficulty or challenge experienced'
      }
    ];
  };

  const generateRecommendations = (emotionScores: Record<string, number>, sentiment: string): string[] => {
    const recommendations: string[] = [];
    
    if (emotionScores.frustration > emotionScores.confidence) {
      recommendations.push('Consider breaking tasks into smaller, more manageable steps');
      recommendations.push('Incorporate more play-based activities to reduce frustration');
    }
    
    if (emotionScores.anxiety > 0) {
      recommendations.push('Use visual schedules and social stories to reduce anxiety');
      recommendations.push('Provide clear transitions between activities');
    }
    
    if (emotionScores.engagement < 2) {
      recommendations.push('Incorporate patient interests into therapy activities');
      recommendations.push('Use varied and interactive approaches to maintain engagement');
    }
    
    if (sentiment === 'positive') {
      recommendations.push('Continue current approach as it is yielding positive emotional responses');
      recommendations.push('Consider gradually increasing challenge level to maintain progress');
    }
    
    if (emotionScores.fatigue > 0) {
      recommendations.push('Monitor energy levels and schedule breaks as needed');
      recommendations.push('Consider shorter, more frequent sessions if fatigue persists');
    }
    
    return recommendations;
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <Smile className="h-5 w-5 text-green-600" />;
      case 'negative': return <Frown className="h-5 w-5 text-red-600" />;
      default: return <Meh className="h-5 w-5 text-gray-600" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800 border-green-200';
      case 'negative': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving': return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'declining': return <TrendingDown className="h-4 w-4 text-red-600" />;
      default: return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-600" />
            Emotional Intelligence Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isAnalyzing ? (
            <div className="flex items-center justify-center py-8">
              <Brain className="h-8 w-8 animate-pulse text-blue-600" />
              <span className="ml-2">Analyzing emotional patterns...</span>
            </div>
          ) : insights ? (
            <div className="space-y-6">
              {/* Overall Sentiment */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getSentimentIcon(insights.overallSentiment)}
                  <span className="font-medium">Overall Sentiment</span>
                </div>
                <Badge className={getSentimentColor(insights.overallSentiment)}>
                  {insights.overallSentiment.charAt(0).toUpperCase() + insights.overallSentiment.slice(1)}
                </Badge>
              </div>

              {/* Emotional Trend */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getTrendIcon(insights.emotionalTrend)}
                  <span className="font-medium">Emotional Trend</span>
                </div>
                <Badge variant={insights.emotionalTrend === 'improving' ? 'default' : 'secondary'}>
                  {insights.emotionalTrend.charAt(0).toUpperCase() + insights.emotionalTrend.slice(1)}
                </Badge>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{Math.round(insights.engagementLevel)}%</div>
                  <div className="text-sm text-blue-800">Engagement</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{Math.round(insights.confidenceLevel)}%</div>
                  <div className="text-sm text-green-800">Confidence</div>
                </div>
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">{Math.round(insights.frustrationLevel)}%</div>
                  <div className="text-sm text-red-800">Frustration</div>
                </div>
              </div>

              {/* Key Emotions */}
              {insights.keyEmotions.length > 0 && (
                <div>
                  <h4 className="font-medium mb-2">Key Emotions Detected</h4>
                  <div className="flex gap-2 flex-wrap">
                    {insights.keyEmotions.map((emotion, index) => (
                      <Badge key={index} variant="outline">
                        {emotion.charAt(0).toUpperCase() + emotion.slice(1)}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Heart className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Analyze session notes to see emotional intelligence insights</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Emotion Breakdown */}
      {emotionData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-purple-600" />
              Emotion Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {emotionData.map((emotion, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{emotion.emotion}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">{Math.round(emotion.intensity)}%</span>
                      {emotion.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-600" />}
                      {emotion.trend === 'down' && <TrendingDown className="h-4 w-4 text-red-600" />}
                    </div>
                  </div>
                  <Progress value={emotion.intensity} className="h-2" />
                  <p className="text-sm text-muted-foreground">{emotion.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recommendations */}
      {insights?.recommendations && insights.recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-600" />
              Emotional Intelligence Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {insights.recommendations.map((recommendation, index) => (
                <div key={index} className="flex items-start gap-2 p-2 bg-yellow-50 rounded-lg">
                  <Target className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{recommendation}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Risk Factors */}
      {insights?.riskFactors && insights.riskFactors.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              Risk Factors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {insights.riskFactors.map((risk, index) => (
                <div key={index} className="flex items-start gap-2 p-2 bg-orange-50 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{risk}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Strengths */}
      {insights?.strengths && insights.strengths.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smile className="h-5 w-5 text-green-600" />
              Emotional Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {insights.strengths.map((strength, index) => (
                <div key={index} className="flex items-start gap-2 p-2 bg-green-50 rounded-lg">
                  <Smile className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{strength}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Re-analyze Button */}
      {sessionNotes.length > 0 && (
        <Button onClick={analyzeEmotionalIntelligence} className="w-full">
          <Brain className="h-4 w-4 mr-2" />
          Re-analyze Emotional Intelligence
        </Button>
      )}
    </div>
  );
}