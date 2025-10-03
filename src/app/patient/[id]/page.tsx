'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import ProgressChart from '@/components/ProgressChart';
import RecommendationsDisplay from '@/components/RecommendationsDisplay';
import { Patient, ProgressMetric, Recommendation, SessionNote } from '@/lib/types';
import { ArrowLeft, FileText, Brain, TrendingUp, Loader2 } from 'lucide-react';

export default function PatientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const patientId = params.id as string;
  
  const [patient, setPatient] = useState<Patient | null>(null);
  const [sessionNote, setSessionNote] = useState('');
  const [progressMetrics, setProgressMetrics] = useState<ProgressMetric[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    fetchPatient();
  }, [patientId]);

  const fetchPatient = async () => {
    try {
      const response = await fetch(`/api/patients/${patientId}`);
      if (response.ok) {
        const patientData = await response.json();
        setPatient(patientData);
      }
    } catch (error) {
      console.error('Error fetching patient:', error);
    }
  };

  const handleAnalyze = async () => {
    if (!sessionNote.trim()) {
      alert('Please enter a session note to analyze');
      return;
    }

    setAnalyzing(true);
    
    try {
      // Create session note object
      const newSessionNote: SessionNote = {
        id: `note-${Date.now()}`,
        patientId,
        date: new Date().toISOString().split('T')[0],
        noteText: sessionNote
      };

      // Analyze the session note
      const analysisResponse = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newSessionNote),
      });

      if (analysisResponse.ok) {
        const newMetrics: ProgressMetric[] = await analysisResponse.json();
        
        // Add new metrics to existing ones
        const updatedMetrics = [...progressMetrics, ...newMetrics];
        setProgressMetrics(updatedMetrics);

        // Get recommendations based on the new metrics
        const recommendationsResponse = await fetch('/api/recommendations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updatedMetrics),
        });

        if (recommendationsResponse.ok) {
          const newRecommendations = await recommendationsResponse.json();
          setRecommendations(newRecommendations);
        }

        // Clear the session note
        setSessionNote('');
      }
    } catch (error) {
      console.error('Error analyzing session note:', error);
      alert('Failed to analyze session note. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateAge = (dateString: string) => {
    const birthDate = new Date(dateString);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Patient not found</h1>
          <Button onClick={() => router.push('/')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Patients
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Button 
          variant="ghost" 
          onClick={() => router.push('/')}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Patients
        </Button>
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{patient.name}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <span>{calculateAge(patient.dateOfBirth)} years old</span>
              <span>•</span>
              <span>Born: {formatDate(patient.dateOfBirth)}</span>
              <span>•</span>
              <span className="font-medium">{patient.diagnosis}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Session Note Input */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                Session Note Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Enter your session notes here. Include details about the patient's progress, challenges, and activities performed..."
                value={sessionNote}
                onChange={(e) => setSessionNote(e.target.value)}
                className="min-h-[200px]"
              />
              <Button 
                onClick={handleAnalyze} 
                disabled={analyzing || !sessionNote.trim()}
                className="w-full"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4 mr-2" />
                    Analyze Session Note
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <RecommendationsDisplay recommendations={recommendations} />
        </div>

        {/* Right Column - Progress Chart */}
        <div>
          <ProgressChart data={progressMetrics} />
          
          {/* Progress Summary */}
          {progressMetrics.length > 0 && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Progress Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(
                    progressMetrics.reduce((acc, metric) => {
                      if (!acc[metric.skillArea]) {
                        acc[metric.skillArea] = [];
                      }
                      acc[metric.skillArea].push(metric);
                      return acc;
                    }, {} as Record<string, ProgressMetric[]>)
                  ).map(([skillArea, metrics]) => {
                    const latestMetric = metrics[metrics.length - 1];
                    const averageScore = metrics.reduce((sum, m) => sum + m.score, 0) / metrics.length;
                    
                    return (
                      <div key={skillArea} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium">{skillArea}</span>
                        <div className="text-right">
                          <div className="text-sm text-gray-600">
                            Latest: {latestMetric.score.toFixed(2)}
                          </div>
                          <div className="text-xs text-gray-500">
                            Average: {averageScore.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}