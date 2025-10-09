'use client';

import { Recommendation } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, BookOpen, Target } from 'lucide-react';

interface RecommendationsDisplayProps {
  recommendations: Recommendation[];
}

const skillAreaColors = {
  'Willingness to Share': 'bg-blue-100 text-blue-800 border-blue-200',
  'Mood Changes': 'bg-purple-100 text-purple-800 border-purple-200',
  'Doctor Notes Quantified': 'bg-green-100 text-green-800 border-green-200',
  'Communication': 'bg-amber-100 text-amber-800 border-amber-200',
  'Social Skills': 'bg-red-100 text-red-800 border-red-200'
};

const skillAreaIcons = {
  'Willingness to Share': Target,
  'Mood Changes': Lightbulb,
  'Doctor Notes Quantified': BookOpen,
  'Communication': BookOpen,
  'Social Skills': Lightbulb
};

export default function RecommendationsDisplay({ recommendations }: RecommendationsDisplayProps) {
  if (recommendations.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-amber-500" />
            Therapy Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle>No Recommendations Available</AlertTitle>
            <AlertDescription>
              Analyze a session note to receive personalized therapy recommendations based on the patient's progress.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-amber-500" />
          Therapy Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recommendations.map((recommendation, index) => {
          const IconComponent = skillAreaIcons[recommendation.skillArea];
          
          return (
            <Alert key={index} className="border-l-4 border-l-amber-500">
              <IconComponent className="h-4 w-4" />
              <AlertTitle className="flex items-center gap-2 mb-2">
                {recommendation.skillArea}
                <Badge 
                  variant="outline" 
                  className={skillAreaColors[recommendation.skillArea]}
                >
                  {recommendation.skillArea}
                </Badge>
              </AlertTitle>
              <AlertDescription className="space-y-2">
                <p className="text-sm font-medium text-gray-900">
                  {recommendation.recommendationText}
                </p>
                {recommendation.conversationStarters && recommendation.conversationStarters.length > 0 && (
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                    <h5 className="text-sm font-medium text-blue-900 mb-2 flex items-center gap-1">
                      <Lightbulb className="h-4 w-4" />
                      Conversation Starters for Next Session:
                    </h5>
                    <ul className="text-sm text-blue-800 space-y-1">
                      {recommendation.conversationStarters.map((starter, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-blue-500 mt-1">•</span>
                          {starter}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <BookOpen className="h-3 w-3" />
                  <span>Source: {recommendation.evidenceSource}</span>
                </div>
              </AlertDescription>
            </Alert>
          );
        })}
      </CardContent>
    </Card>
  );
}