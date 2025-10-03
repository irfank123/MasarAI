'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { 
  Mic, 
  MicOff, 
  Play, 
  Pause, 
  Square, 
  Download,
  Trash2,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  Clock,
  FileText,
  Brain,
  AlertCircle,
  CheckCircle,
  Scissors,
  Save,
  Share
} from 'lucide-react';

interface Recording {
  id: string;
  patientId: string;
  title: string;
  date: string;
  duration: number;
  audioBlob?: Blob;
  audioUrl?: string;
  transcript?: string;
  analysis?: {
    sentiment: string;
    keywords: string[];
    skillAreas: string[];
    recommendations: string[];
  };
  tags: string[];
  notes: string;
}

interface SessionRecordingProps {
  patientId: string;
  patientName: string;
  onRecordingComplete?: (recording: Recording) => void;
  onTranscriptGenerated?: (transcript: string) => void;
}

export default function SessionRecording({ 
  patientId, 
  patientName, 
  onRecordingComplete,
  onTranscriptGenerated 
}: SessionRecordingProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [currentRecording, setCurrentRecording] = useState<Recording | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [recordingTitle, setRecordingTitle] = useState('');
  const [recordingNotes, setRecordingNotes] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const playbackTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    loadRecordings();
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (playbackTimerRef.current) clearInterval(playbackTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (isRecording && !isPaused) {
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRecording, isPaused]);

  const loadRecordings = () => {
    // Load recordings from localStorage (in production, this would be from a database)
    const savedRecordings = localStorage.getItem(`recordings_${patientId}`);
    if (savedRecordings) {
      setRecordings(JSON.parse(savedRecordings));
    }
  };

  const saveRecordings = (updatedRecordings: Recording[]) => {
    localStorage.setItem(`recordings_${patientId}`, JSON.stringify(updatedRecordings));
    setRecordings(updatedRecordings);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        
        const newRecording: Recording = {
          id: `recording_${Date.now()}`,
          patientId,
          title: recordingTitle || `Session ${new Date().toLocaleDateString()}`,
          date: new Date().toISOString(),
          duration: recordingTime,
          audioBlob,
          audioUrl,
          tags: [],
          notes: recordingNotes
        };

        setCurrentRecording(newRecording);
        setIsRecording(false);
        setRecordingTime(0);
        setRecordingTitle('');
        setRecordingNotes('');
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setIsPaused(false);
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Error accessing microphone. Please ensure you have granted microphone permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
    }
  };

  const togglePause = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume();
      } else {
        mediaRecorderRef.current.pause();
      }
      setIsPaused(!isPaused);
    }
  };

  const saveRecording = () => {
    if (currentRecording) {
      const updatedRecordings = [...recordings, currentRecording];
      saveRecordings(updatedRecordings);
      setCurrentRecording(null);
      
      if (onRecordingComplete) {
        onRecordingComplete(currentRecording);
      }
    }
  };

  const playRecording = (recording: Recording) => {
    if (recording.audioUrl) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      
      audioRef.current = new Audio(recording.audioUrl);
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.volume = isMuted ? 0 : volume;
      
      audioRef.current.onplay = () => {
        setIsPlaying(true);
        startPlaybackTimer(recording.duration);
      };
      
      audioRef.current.onpause = () => {
        setIsPlaying(false);
        if (playbackTimerRef.current) {
          clearInterval(playbackTimerRef.current);
        }
      };
      
      audioRef.current.onended = () => {
        setIsPlaying(false);
        setPlaybackProgress(0);
        if (playbackTimerRef.current) {
          clearInterval(playbackTimerRef.current);
        }
      };
      
      audioRef.current.ontimeupdate = () => {
        if (audioRef.current) {
          const progress = (audioRef.current.currentTime / recording.duration) * 100;
          setPlaybackProgress(progress);
        }
      };
      
      audioRef.current.play();
    }
  };

  const pausePlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  const startPlaybackTimer = (duration: number) => {
    if (playbackTimerRef.current) {
      clearInterval(playbackTimerRef.current);
    }
    
    playbackTimerRef.current = setInterval(() => {
      if (audioRef.current) {
        const progress = (audioRef.current.currentTime / duration) * 100;
        setPlaybackProgress(progress);
      }
    }, 100);
  };

  const skipBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 10);
    }
  };

  const skipForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(audioRef.current.duration, audioRef.current.currentTime + 10);
    }
  };

  const deleteRecording = (recordingId: string) => {
    const updatedRecordings = recordings.filter(r => r.id !== recordingId);
    saveRecordings(updatedRecordings);
  };

  const downloadRecording = (recording: Recording) => {
    if (recording.audioUrl) {
      const a = document.createElement('a');
      a.href = recording.audioUrl;
      a.download = `${recording.title.replace(/\s+/g, '_')}.wav`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const analyzeRecording = async (recording: Recording) => {
    setIsAnalyzing(true);
    
    try {
      // Simulate AI analysis (in production, use z-ai-web-dev-sdk)
      const analysis = await performAIAnalysis(recording);
      
      const updatedRecordings = recordings.map(r => 
        r.id === recording.id ? { ...r, analysis } : r
      );
      
      saveRecordings(updatedRecordings);
      
      if (analysis.transcript && onTranscriptGenerated) {
        onTranscriptGenerated(analysis.transcript);
      }
    } catch (error) {
      console.error('Error analyzing recording:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const performAIAnalysis = async (recording: Recording): Promise<{
    transcript: string;
    sentiment: string;
    keywords: string[];
    skillAreas: string[];
    recommendations: string[];
  }> => {
    // Simulate AI analysis with mock data
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockTranscript = `Patient session recording for ${recording.title}. 
    The patient showed good engagement during therapy activities. 
    Progress noted in fine motor skills and communication. 
    Some frustration observed during challenging tasks but overall positive session.`;
    
    const sentiment = 'positive';
    const keywords = ['engagement', 'progress', 'fine motor', 'communication', 'frustration'];
    const skillAreas = ['Fine Motor', 'Communication'];
    const recommendations = [
      'Continue current approach for fine motor skills',
      'Introduce new communication activities',
      'Monitor frustration levels and provide support as needed'
    ];
    
    return {
      transcript: mockTranscript,
      sentiment,
      keywords,
      skillAreas,
      recommendations
    };
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800';
      case 'negative': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Recording Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mic className="h-5 w-5 text-red-600" />
            Session Recording
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Recording Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Recording Title</label>
              <input
                type="text"
                placeholder="Enter recording title..."
                value={recordingTitle}
                onChange={(e) => setRecordingTitle(e.target.value)}
                className="w-full p-2 border rounded-md"
                disabled={isRecording}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Session Notes</label>
              <textarea
                placeholder="Add session notes..."
                value={recordingNotes}
                onChange={(e) => setRecordingNotes(e.target.value)}
                className="w-full p-2 border rounded-md h-20"
                disabled={isRecording}
              />
            </div>
          </div>

          {/* Recording Controls */}
          <div className="flex items-center gap-2">
            {!isRecording ? (
              <Button onClick={startRecording} className="flex-1">
                <Mic className="h-4 w-4 mr-2" />
                Start Recording
              </Button>
            ) : (
              <>
                <Button onClick={stopRecording} variant="destructive" className="flex-1">
                  <Square className="h-4 w-4 mr-2" />
                  Stop Recording
                </Button>
                <Button onClick={togglePause} variant="outline">
                  {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </Button>
              </>
            )}
          </div>

          {/* Recording Status */}
          {isRecording && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{formatTime(recordingTime)}</span>
                <Badge variant={isPaused ? "secondary" : "default"}>
                  {isPaused ? "Paused" : "Recording"}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-red-600">Recording in progress...</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Current Recording Preview */}
      {currentRecording && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              Recording Preview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <p className="text-sm">{currentRecording.title}</p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Duration</label>
                <p className="text-sm">{formatTime(currentRecording.duration)}</p>
              </div>
            </div>
            
            {currentRecording.notes && (
              <div>
                <label className="block text-sm font-medium mb-1">Notes</label>
                <p className="text-sm">{currentRecording.notes}</p>
              </div>
            )}
            
            <div className="flex gap-2">
              <Button onClick={saveRecording} className="flex-1">
                <Save className="h-4 w-4 mr-2" />
                Save Recording
              </Button>
              <Button onClick={() => setCurrentRecording(null)} variant="outline">
                Discard
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Playback Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Play className="h-5 w-5 text-green-600" />
            Playback Controls
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Playback Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>{formatTime((playbackProgress / 100) * (currentRecording?.duration || 0))}</span>
              <span>{formatTime(currentRecording?.duration || 0)}</span>
            </div>
            <Progress value={playbackProgress} className="h-2" />
          </div>

          {/* Playback Controls */}
          <div className="flex items-center gap-2">
            <Button onClick={skipBackward} variant="outline" size="sm">
              <SkipBack className="h-4 w-4" />
            </Button>
            <Button onClick={isPlaying ? pausePlayback : () => currentRecording && playRecording(currentRecording)} size="sm">
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <Button onClick={skipForward} variant="outline" size="sm">
              <SkipForward className="h-4 w-4" />
            </Button>
            
            <div className="flex items-center gap-2 ml-4">
              <Button onClick={() => setIsMuted(!isMuted)} variant="ghost" size="sm">
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
              <Slider
                value={[volume]}
                onValueChange={(value) => setVolume(value[0])}
                max={1}
                min={0}
                step={0.1}
                className="w-24"
              />
            </div>
            
            <div className="flex items-center gap-2 ml-4">
              <span className="text-sm">Speed:</span>
              <select
                value={playbackRate}
                onChange={(e) => setPlaybackRate(parseFloat(e.target.value))}
                className="text-sm border rounded p-1"
              >
                <option value={0.5}>0.5x</option>
                <option value={1}>1x</option>
                <option value={1.5}>1.5x</option>
                <option value={2}>2x</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Saved Recordings */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Saved Recordings
        </h3>
        
        {recordings.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <Mic className="h-12 w-12 mx-auto mb-2 text-gray-400" />
              <p className="text-gray-500">No recordings saved yet</p>
              <p className="text-sm text-gray-400 mt-1">Start recording to save session audio</p>
            </CardContent>
          </Card>
        ) : (
          recordings.map((recording) => (
            <Card key={recording.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{recording.title}</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{new Date(recording.date).toLocaleDateString()}</span>
                      <span>•</span>
                      <span>{formatTime(recording.duration)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {recording.analysis && (
                      <Badge className={getSentimentColor(recording.analysis.sentiment)}>
                        {recording.analysis.sentiment}
                      </Badge>
                    )}
                    <Badge variant="outline">
                      {recording.tags.length} tags
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {recording.notes && (
                  <div>
                    <p className="text-sm text-muted-foreground">{recording.notes}</p>
                  </div>
                )}
                
                {recording.analysis && (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm font-medium mb-2">AI Analysis Results:</div>
                    <div className="space-y-2 text-sm">
                      <div><strong>Transcript:</strong> {recording.analysis.transcript.substring(0, 100)}...</div>
                      <div><strong>Keywords:</strong> {recording.analysis.keywords.join(', ')}</div>
                      <div><strong>Skill Areas:</strong> {recording.analysis.skillAreas.join(', ')}</div>
                    </div>
                  </div>
                )}
                
                <div className="flex gap-2">
                  <Button 
                    onClick={() => playRecording(recording)}
                    variant="outline"
                    size="sm"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Play
                  </Button>
                  <Button 
                    onClick={() => analyzeRecording(recording)}
                    variant="outline"
                    size="sm"
                    disabled={isAnalyzing}
                  >
                    {isAnalyzing ? (
                      <Brain className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <Brain className="h-4 w-4 mr-2" />
                    )}
                    Analyze
                  </Button>
                  <Button 
                    onClick={() => downloadRecording(recording)}
                    variant="outline"
                    size="sm"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button 
                    onClick={() => deleteRecording(recording.id)}
                    variant="outline"
                    size="sm"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Audio element for playback */}
      <audio ref={audioRef} />
    </div>
  );
}