'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Mic, 
  MicOff, 
  Play, 
  Pause, 
  Square, 
  Volume2, 
  VolumeX,
  Brain,
  TrendingUp,
  Clock,
  FileText
} from 'lucide-react';

interface VoiceAnalysisProps {
  onTranscriptComplete: (transcript: string) => void;
  onRealTimeAnalysis?: (analysis: {
    sentiment: string;
    confidence: number;
    keywords: string[];
    skillAreas: string[];
  }) => void;
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

export default function VoiceAnalysis({ 
  onTranscriptComplete, 
  onRealTimeAnalysis 
}: VoiceAnalysisProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState<any>(null);
  const [audioLevel, setAudioLevel] = useState(0);
  const [recordingTime, setRecordingTime] = useState(0);
  const [realTimeSentiment, setRealTimeSentiment] = useState<{
    sentiment: string;
    confidence: number;
    keywords: string[];
    skillAreas: string[];
  } | null>(null);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const microphoneRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Initialize speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onresult = (event: SpeechRecognitionEvent) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            currentTranscript += transcript + ' ';
          }
        }
        
        if (currentTranscript) {
          setTranscript(prev => prev + currentTranscript);
          analyzeRealTimeTranscript(currentTranscript);
        }
      };

      rec.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
      };

      rec.onend = () => {
        if (isRecording && !isPaused) {
          rec.start();
        }
      };

      setRecognition(rec);
    }

    return () => {
      if (recognition) {
        recognition.stop();
      }
      stopAudioAnalysis();
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRecording, isPaused]);

  const startRecording = async () => {
    if (!recognition) {
      alert('Speech recognition is not supported in your browser');
      return;
    }

    try {
      await startAudioAnalysis();
      recognition.start();
      setIsRecording(true);
      setIsPaused(false);
      setTranscript('');
      setRecordingTime(0);
      
      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error starting recording:', error);
    }
  };

  const stopRecording = () => {
    if (recognition) {
      recognition.stop();
    }
    setIsRecording(false);
    setIsPaused(false);
    stopAudioAnalysis();
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    if (transcript.trim()) {
      onTranscriptComplete(transcript);
    }
  };

  const togglePause = () => {
    if (!recognition) return;
    
    if (isPaused) {
      recognition.start();
      startAudioAnalysis();
      if (timerRef.current) {
        timerRef.current = setInterval(() => {
          setRecordingTime(prev => prev + 1);
        }, 1000);
      }
    } else {
      recognition.stop();
      stopAudioAnalysis();
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    setIsPaused(!isPaused);
  };

  const startAudioAnalysis = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamSource(stream);
      
      analyser.fftSize = 256;
      microphone.connect(analyser);
      
      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      microphoneRef.current = microphone;
      
      analyzeAudio();
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopAudioAnalysis = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    setAudioLevel(0);
  };

  const analyzeAudio = () => {
    if (!analyserRef.current) return;
    
    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);
    
    const average = dataArray.reduce((sum, value) => sum + value, 0) / dataArray.length;
    const normalizedLevel = Math.min(100, (average / 128) * 100);
    setAudioLevel(normalizedLevel);
    
    animationFrameRef.current = requestAnimationFrame(analyzeAudio);
  };

  const analyzeRealTimeTranscript = async (text: string) => {
    // Simulate real-time analysis (in production, this would call your AI API)
    const keywords = extractKeywords(text);
    const skillAreas = identifySkillAreas(keywords);
    const sentiment = await analyzeSentiment(text);
    
    const analysis = {
      sentiment: sentiment.label,
      confidence: sentiment.confidence,
      keywords,
      skillAreas
    };
    
    setRealTimeSentiment(analysis);
    onRealTimeAnalysis?.(analysis);
  };

  const extractKeywords = (text: string): string[] => {
    const therapyKeywords = [
      'progress', 'improved', 'difficulty', 'struggle', 'successful', 'frustrated',
      'engaged', 'focused', 'distracted', 'cooperative', 'resistant',
      'balance', 'walking', 'running', 'jumping', 'grasp', 'writing', 'speaking',
      'communication', 'social', 'interaction', 'fine motor', 'gross motor'
    ];
    
    return therapyKeywords.filter(keyword => 
      text.toLowerCase().includes(keyword)
    );
  };

  const identifySkillAreas = (keywords: string[]): string[] => {
    const skillAreaMap = {
      'Fine Motor': ['grasp', 'writing', 'fine motor', 'pencil', 'button', 'cutting'],
      'Gross Motor': ['balance', 'walking', 'running', 'jumping', 'gross motor'],
      'Communication': ['speaking', 'communication', 'language', 'speech', 'talking'],
      'Social Skills': ['social', 'interaction', 'cooperative', 'sharing', 'friend']
    };
    
    const identifiedAreas: string[] = [];
    
    for (const [skillArea, areaKeywords] of Object.entries(skillAreaMap)) {
      if (areaKeywords.some(keyword => keywords.some(k => k.includes(keyword)))) {
        identifiedAreas.push(skillArea);
      }
    }
    
    return identifiedAreas;
  };

  const analyzeSentiment = async (text: string): Promise<{ label: string; confidence: number }> => {
    // Simulate sentiment analysis (in production, use z-ai-web-dev-sdk)
    const positiveWords = ['progress', 'improved', 'successful', 'engaged', 'focused', 'cooperative'];
    const negativeWords = ['difficulty', 'struggle', 'frustrated', 'distracted', 'resistant'];
    
    const lowerText = text.toLowerCase();
    const positiveCount = positiveWords.filter(word => lowerText.includes(word)).length;
    const negativeCount = negativeWords.filter(word => lowerText.includes(word)).length;
    
    let label = 'neutral';
    let confidence = 0.5;
    
    if (positiveCount > negativeCount) {
      label = 'positive';
      confidence = Math.min(0.9, 0.5 + (positiveCount - negativeCount) * 0.1);
    } else if (negativeCount > positiveCount) {
      label = 'negative';
      confidence = Math.min(0.9, 0.5 + (negativeCount - positiveCount) * 0.1);
    }
    
    return { label, confidence };
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800 border-green-200';
      case 'negative': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-blue-600" />
          Real-Time Voice Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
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
            {/* Audio Level Indicator */}
            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-blue-600" />
              <Progress value={audioLevel} className="flex-1" />
              <span className="text-sm text-muted-foreground">{Math.round(audioLevel)}%</span>
            </div>

            {/* Recording Time */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{formatTime(recordingTime)}</span>
              <Badge variant={isPaused ? "secondary" : "default"}>
                {isPaused ? "Paused" : "Recording"}
              </Badge>
            </div>

            {/* Real-time Analysis */}
            {realTimeSentiment && (
              <div className="border rounded-lg p-3 bg-gray-50">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <span className="font-medium text-sm">Real-Time Analysis</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Sentiment:</span>
                    <Badge 
                      variant="outline" 
                      className={getSentimentColor(realTimeSentiment.sentiment)}
                    >
                      {realTimeSentiment.sentiment} ({Math.round(realTimeSentiment.confidence * 100)}%)
                    </Badge>
                  </div>
                  
                  {realTimeSentiment.skillAreas.length > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Skill Areas:</span>
                      <div className="flex gap-1">
                        {realTimeSentiment.skillAreas.map((area, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {area}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {realTimeSentiment.keywords.length > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Keywords:</span>
                      <div className="flex gap-1 flex-wrap">
                        {realTimeSentiment.keywords.slice(0, 5).map((keyword, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Transcript Preview */}
        {transcript && (
          <div className="border rounded-lg p-3 bg-gray-50">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="h-4 w-4 text-blue-600" />
              <span className="font-medium text-sm">Live Transcript</span>
            </div>
            <p className="text-sm text-gray-700 max-h-32 overflow-y-auto">
              {transcript}
            </p>
          </div>
        )}

        {/* Browser Support Notice */}
        {!recognition && (
          <div className="text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              Voice recognition is not supported in your browser. Please use Chrome, Edge, or Safari for the best experience.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}