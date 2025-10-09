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
import PatientHistory from '@/components/PatientHistory';
import { Patient, ProgressMetric, Recommendation, SessionNote, SessionTracking } from '@/lib/types';
import { 
  ArrowLeft, 
  FileText, 
  Brain, 
  TrendingUp, 
  Loader2,
  Mic,
  Download,
  Play,
  Square,
  BarChart3,
  Activity,
  DollarSign,
  Award,
  Target,
  Users,
  Sparkles,
  Rocket,
  Shield,
  Database,
  History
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
  const [sessionTracking, setSessionTracking] = useState<SessionTracking[]>([]);
  const [activeSession, setActiveSession] = useState<SessionTracking | null>(null);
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
            noteText: 'Patient showed good engagement in fine motor activities. Completed puzzle with minimal assistance. Demonstrated improved pencil grip.',
            points: 85,
            sessionNumber: 1,
            isActive: false
          },
          {
            id: 'note-2',
            patientId,
            date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            noteText: 'Worked on balance and coordination activities. Patient showed progress in walking on balance beam. Some frustration observed but overall positive session.',
            points: 72,
            sessionNumber: 2,
            isActive: false
          }
        ];
        setSessionNotes(sampleNotes);
        
        // Generate session tracking data
        const sampleTracking: SessionTracking[] = [
          {
            sessionId: 'session-1',
            patientId,
            sessionNumber: 1,
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            startTime: '09:00',
            endTime: '10:00',
            isActive: false,
            points: 85,
            activities: ['Fine Motor Skills', 'Puzzle Completion'],
            mood: 'Positive',
            willingnessToShare: 8,
            notes: 'Good engagement and progress'
          },
          {
            sessionId: 'session-2',
            patientId,
            sessionNumber: 2,
            date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            startTime: '09:30',
            endTime: '10:30',
            isActive: false,
            points: 72,
            activities: ['Balance Training', 'Coordination Exercises'],
            mood: 'Mixed',
            willingnessToShare: 6,
            notes: 'Some frustration but overall positive'
          }
        ];
        setSessionTracking(sampleTracking);
        
        // Generate some sample progress metrics with new skill areas
        const sampleMetrics: ProgressMetric[] = [
          {
            patientId,
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            skillArea: 'Willingness to Share',
            score: 0.8,
            summary: 'Good progress in willingness to share',
            sessionId: 'session-1'
          },
          {
            patientId,
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            skillArea: 'Mood Changes',
            score: 0.7,
            summary: 'Positive mood changes observed',
            sessionId: 'session-1'
          },
          {
            patientId,
            date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            skillArea: 'Doctor Notes Quantified',
            score: 0.85,
            summary: 'Good progress documented in notes',
            sessionId: 'session-1'
          },
          {
            patientId,
            date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            skillArea: 'Willingness to Share',
            score: 0.6,
            summary: 'Developing willingness to share',
            sessionId: 'session-2'
          },
          {
            patientId,
            date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            skillArea: 'Mood Changes',
            score: 0.5,
            summary: 'Variable mood patterns observed',
            sessionId: 'session-2'
          },
          {
            patientId,
            date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            skillArea: 'Doctor Notes Quantified',
            score: 0.7,
            summary: 'Moderate progress in documentation',
            sessionId: 'session-2'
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
        noteText: sessionNote,
        points: 0,
        sessionNumber: sessionTracking.length + 1,
        isActive: activeSession !== null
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
        
        // Add session ID to metrics
        const metricsWithSessionId = newMetrics.map(metric => ({
          ...metric,
          sessionId: activeSession?.sessionId || `session-${Date.now()}`
        }));
        
        // Add new metrics to existing ones
        const updatedMetrics = [...progressMetrics, ...metricsWithSessionId];
        setProgressMetrics(updatedMetrics);

        // Calculate points based on analysis
        const averageScore = metricsWithSessionId.reduce((sum, m) => sum + m.score, 0) / metricsWithSessionId.length;
        const points = Math.round(averageScore * 100);
        
        // Update session points if active session exists
        if (activeSession) {
          updateSessionPoints(activeSession.sessionId, points);
          newSessionNote.points = points;
        }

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

  const startNewSession = () => {
    // End any active session first
    if (activeSession) {
      endCurrentSession();
    }
    
    const newSession: SessionTracking = {
      sessionId: `session-${Date.now()}`,
      patientId,
      sessionNumber: sessionTracking.length + 1,
      date: new Date().toISOString().split('T')[0],
      startTime: new Date().toLocaleTimeString(),
      isActive: true,
      points: 0,
      activities: [],
      mood: 'Neutral',
      willingnessToShare: 5,
      notes: ''
    };
    
    setActiveSession(newSession);
    setSessionTracking(prev => [...prev, newSession]);
  };

  const endCurrentSession = () => {
    if (activeSession) {
      const endedSession = {
        ...activeSession,
        isActive: false,
        endTime: new Date().toLocaleTimeString()
      };
      
      setActiveSession(null);
      setSessionTracking(prev => 
        prev.map(session => 
          session.sessionId === activeSession.sessionId ? endedSession : session
        )
      );
    }
  };

  const updateSessionPoints = (sessionId: string, points: number) => {
    setSessionTracking(prev => 
      prev.map(session => 
        session.sessionId === sessionId 
          ? { ...session, points: Math.max(0, Math.min(100, points)) }
          : session
      )
    );
    
    if (activeSession && activeSession.sessionId === sessionId) {
      setActiveSession(prev => prev ? { ...prev, points: Math.max(0, Math.min(100, points)) } : null);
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
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <Badge className="bg-blue-100 text-blue-800">
              {progressMetrics.length} Sessions
            </Badge>
            <Badge className="bg-green-100 text-green-800">
              Active
            </Badge>
            {activeSession && (
              <Badge className="bg-orange-100 text-orange-800">
                Session {activeSession.sessionNumber} Active
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="overview" className="flex items-center gap-1">
            <Activity className="h-4 w-4" />
            <span className="hidden sm:inline">Overview</span>
          </TabsTrigger>
          <TabsTrigger value="voice" className="flex items-center gap-1">
            <Mic className="h-4 w-4" />
            <span className="hidden sm:inline">Voice AI</span>
          </TabsTrigger>
          <TabsTrigger value="ai-analysis" className="flex items-center gap-1">
            <Brain className="h-4 w-4" />
            <span className="hidden sm:inline">AI Analysis</span>
          </TabsTrigger>
          <TabsTrigger value="documentation" className="flex items-center gap-1">
            <FileText className="h-4 w-4" />
            <span className="hidden sm:inline">Documents</span>
          </TabsTrigger>
          <TabsTrigger value="patient-history" className="flex items-center gap-1">
            <History className="h-4 w-4" />
            <span className="hidden sm:inline">Patient History</span>
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Session Note Input and Audio Recording */}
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

              {/* Audio Recording Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mic className="h-5 w-5 text-purple-600" />
                    Audio Recording
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <SessionRecording 
                    patientId={patientId}
                    patientName={patient.name}
                    onTranscriptGenerated={setSessionNote}
                  />
                </CardContent>
              </Card>

              {/* Recommendations */}
              <RecommendationsDisplay recommendations={recommendations} />
            </div>

            {/* Right Column - Progress Chart and Voice Analysis */}
            <div className="space-y-6">
              <ProgressChart data={progressMetrics} />
              
              {/* Voice Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mic className="h-5 w-5 text-green-600" />
                    Voice Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <VoiceAnalysis 
                    onTranscriptComplete={handleVoiceTranscriptComplete}
                  />
                </CardContent>
              </Card>
              
              {/* Progress Summary */}
              {progressMetrics.length > 0 && (
                <Card>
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

          {/* Session Tracking */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-purple-600" />
                Session Tracking & Points
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Session Controls */}
                <div className="flex gap-2">
                  <Button 
                    onClick={startNewSession} 
                    disabled={activeSession !== null}
                    className="flex-1"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Start New Session
                  </Button>
                  <Button 
                    onClick={endCurrentSession} 
                    disabled={activeSession === null}
                    variant="outline"
                    className="flex-1"
                  >
                    <Square className="h-4 w-4 mr-2" />
                    End Session
                  </Button>
                </div>

                {/* Active Session Display */}
                {activeSession && (
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-blue-900">Active Session #{activeSession.sessionNumber}</h4>
                      <Badge className="bg-green-100 text-green-800">
                        Live
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Started:</span>
                        <div className="font-medium">{activeSession.startTime}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Points:</span>
                        <div className="font-medium">{activeSession.points}/100</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Mood:</span>
                        <div className="font-medium">{activeSession.mood}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Willingness:</span>
                        <div className="font-medium">{activeSession.willingnessToShare}/10</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Session History */}
                <div className="space-y-2">
                  <h4 className="font-medium">Session History</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {sessionTracking
                      .slice()
                      .reverse()
                      .map((session) => (
                        <div key={session.sessionId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="flex-shrink-0">
                              {session.isActive ? (
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              ) : (
                                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                              )}
                            </div>
                            <div>
                              <div className="font-medium">Session #{session.sessionNumber}</div>
                              <div className="text-sm text-gray-600">
                                {session.date} • {session.startTime}
                                {session.endTime && ` - ${session.endTime}`}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">{session.points}/100 pts</div>
                            <div className="text-sm text-gray-600">{session.mood}</div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Voice AI Tab - Simplified for downloads and advanced features */}
        <TabsContent value="voice" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="h-5 w-5 text-purple-600" />
                Voice AI Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center p-6 border-2 border-dashed border-gray-300 rounded-lg">
                  <Mic className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Voice Analysis Features</h3>
                  <p className="text-gray-600 mb-4">Access advanced voice analysis features and download session recordings</p>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Download Session Recordings
                    </Button>
                    <Button variant="outline" className="w-full">
                      <FileText className="h-4 w-4 mr-2" />
                      Export Voice Analysis Reports
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Analysis Tab - Merged Emotional and Predictive */}
        <TabsContent value="ai-analysis" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <EmotionalIntelligence 
              sessionNotes={sessionNotes.map(note => note.noteText)}
              patientId={patientId}
            />
            <PredictiveForecasting 
              progressData={progressMetrics}
              patientId={patientId}
            />
          </div>
        </TabsContent>

        {/* Documentation Tab */}
        <TabsContent value="documentation" className="space-y-6">
          <InsuranceDocumentation 
            patient={patient}
            sessionNotes={sessionNotes}
            progressData={progressMetrics}
          />
        </TabsContent>

        {/* Patient History Tab */}
        <TabsContent value="patient-history" className="space-y-6">
          <PatientHistory patientId={patientId} patientName={patient.name} />
        </TabsContent>


      </Tabs>
    </div>
  );
}