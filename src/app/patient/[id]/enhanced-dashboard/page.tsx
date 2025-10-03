'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import ProgressChart from '@/components/ProgressChart';
import RecommendationsDisplay from '@/components/RecommendationsDisplay';
import VoiceAnalysis from '@/components/VoiceAnalysis';
import EmotionalIntelligence from '@/components/EmotionalIntelligence';
import PredictiveForecasting from '@/components/PredictiveForecasting';
import LiveDashboard from '@/components/LiveDashboard';
import InsuranceDocumentation from '@/components/InsuranceDocumentation';
import SessionRecording from '@/components/SessionRecording';
import Gamification from '@/components/Gamification';
import DemoMetrics from '@/components/DemoMetrics';
import { Patient, ProgressMetric, Recommendation, SessionNote } from '@/lib/types';
import { 
  ArrowLeft, 
  FileText, 
  Brain, 
  TrendingUp, 
  Loader2,
  Mic,
  Heart,
  BarChart3,
  Activity,
  DollarSign,
  Award,
  Target,
  Zap,
  Users,
  Sparkles,
  Rocket,
  Shield,
  Database
} from 'lucide-react';

export default function EnhancedPatientDetailPage() {
  const params = useParams();
  const router = useRouter();
  const patientId = params.id as string;
  
  const [patient, setPatient] = useState<Patient | null>(null);
  const [sessionNote, setSessionNote] = useState('');
  const [progressMetrics, setProgressMetrics] = useState<ProgressMetric[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [sessionNotes, setSessionNotes] = useState<SessionNote[]>([]);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchPatient();
  }, [patientId]);

  const fetchPatient = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/patients/${patientId}`);
      if (response.ok) {
        const patientData = await response.json();
        setPatient(patientData);
        
        // Generate some sample session notes for demo
        const sampleNotes: SessionNote[] = [
          {
            id: 'note-1',
            patientId,
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            noteText: 'Patient showed good engagement in fine motor activities. Completed puzzle with minimal assistance. Demonstrated improved pencil grip.'
          },
          {
            id: 'note-2',
            patientId,
            date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            noteText: 'Worked on balance and coordination activities. Patient showed progress in walking on balance beam. Some frustration observed but overall positive session.'
          }
        ];
        setSessionNotes(sampleNotes);
        
        // Generate some sample progress metrics
        const sampleMetrics: ProgressMetric[] = [
          {
            patientId,
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            skillArea: 'Fine Motor',
            score: 0.6,
            summary: 'Good progress in fine motor skills'
          },
          {
            patientId,
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            skillArea: 'Gross Motor',
            score: 0.4,
            summary: 'Developing gross motor coordination'
          },
          {
            patientId,
            date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            skillArea: 'Fine Motor',
            score: 0.3,
            summary: 'Initial fine motor assessment'
          },
          {
            patientId,
            date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            skillArea: 'Gross Motor',
            score: 0.2,
            summary: 'Beginning gross motor skills development'
          }
        ];
        setProgressMetrics(sampleMetrics);
      }
    } catch (error) {
      console.error('Error fetching patient:', error);
    } finally {
      setLoading(false);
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

      // Add to session notes
      setSessionNotes(prev => [...prev, newSessionNote]);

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

  const handleVoiceTranscriptComplete = (transcript: string) => {
    setSessionNote(transcript);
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
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <Badge className="bg-blue-100 text-blue-800">
              {progressMetrics.length} Sessions
            </Badge>
            <Badge className="bg-green-100 text-green-800">
              Active
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
          <TabsTrigger value="overview" className="flex items-center gap-1">
            <Activity className="h-4 w-4" />
            <span className="hidden sm:inline">Overview</span>
          </TabsTrigger>
          <TabsTrigger value="voice" className="flex items-center gap-1">
            <Mic className="h-4 w-4" />
            <span className="hidden sm:inline">Voice AI</span>
          </TabsTrigger>
          <TabsTrigger value="emotional" className="flex items-center gap-1">
            <Heart className="h-4 w-4" />
            <span className="hidden sm:inline">Emotional AI</span>
          </TabsTrigger>
          <TabsTrigger value="predictive" className="flex items-center gap-1">
            <Brain className="h-4 w-4" />
            <span className="hidden sm:inline">Predictive</span>
          </TabsTrigger>
          <TabsTrigger value="documentation" className="flex items-center gap-1">
            <FileText className="h-4 w-4" />
            <span className="hidden sm:inline">Documents</span>
          </TabsTrigger>
          <TabsTrigger value="advanced" className="flex items-center gap-1">
            <Zap className="h-4 w-4" />
            <span className="hidden sm:inline">Advanced</span>
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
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

          {/* Live Dashboard */}
          <LiveDashboard 
            progressData={progressMetrics} 
            patientId={patientId} 
          />
        </TabsContent>

        {/* Voice AI Tab */}
        <TabsContent value="voice" className="space-y-6">
          <VoiceAnalysis 
            onTranscriptComplete={handleVoiceTranscriptComplete}
          />
          
          <SessionRecording 
            patientId={patientId}
            patientName={patient.name}
            onTranscriptGenerated={setSessionNote}
          />
        </TabsContent>

        {/* Emotional AI Tab */}
        <TabsContent value="emotional" className="space-y-6">
          <EmotionalIntelligence 
            sessionNotes={sessionNotes.map(note => note.noteText)}
            patientId={patientId}
          />
        </TabsContent>

        {/* Predictive AI Tab */}
        <TabsContent value="predictive" className="space-y-6">
          <PredictiveForecasting 
            progressData={progressMetrics}
            patientId={patientId}
          />
        </TabsContent>

        {/* Documentation Tab */}
        <TabsContent value="documentation" className="space-y-6">
          <InsuranceDocumentation 
            patient={patient}
            sessionNotes={sessionNotes}
            progressData={progressMetrics}
          />
        </TabsContent>

        {/* Advanced Features Tab */}
        <TabsContent value="advanced" className="space-y-6">
          <Gamification 
            progressData={progressMetrics}
            sessionCount={sessionNotes.length}
            patientId={patientId}
          />
          
          <DemoMetrics 
            progressData={progressMetrics}
            sessionCount={sessionNotes.length}
            patientCount={1}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}