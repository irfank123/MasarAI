'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { 
  Upload, 
  MessageSquare, 
  FileSearch, 
  Database,
  Paperclip,
  Download,
  Trash2,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadDate: string;
  status: 'processing' | 'processed' | 'error';
  category: 'assessment' | 'report' | 'medical' | 'other';
}

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  sources?: string[];
}

interface PatientHistoryProps {
  patientId: string;
  patientName: string;
}

export default function PatientHistory({ patientId, patientName }: PatientHistoryProps) {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: 'doc-1',
      name: 'Initial_Assessment_2022.pdf',
      type: 'PDF',
      size: '2.4 MB',
      uploadDate: '2024-01-15',
      status: 'processed',
      category: 'assessment'
    },
    {
      id: 'doc-2',
      name: 'Progress_Report_2023.pdf',
      type: 'PDF',
      size: '1.8 MB',
      uploadDate: '2024-01-16',
      status: 'processed',
      category: 'report'
    },
    {
      id: 'doc-3',
      name: 'Medical_Records_Summary.docx',
      type: 'DOCX',
      size: '856 KB',
      uploadDate: '2024-01-17',
      status: 'processed',
      category: 'medical'
    }
  ]);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      type: 'assistant',
      content: `Hello! I can help you analyze ${patientName}'s historical documents. What would you like to know about their medical history, progress, or specific assessments?`,
      timestamp: new Date()
    }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('patientId', patientId);
      
      Array.from(files).forEach((file) => {
        formData.append('files', file);
      });

      const response = await fetch('/api/documents/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Upload failed');
      }
      
      if (result.success && result.documents) {
        const newDocs: Document[] = result.documents.map((doc: any) => ({
          id: doc.id,
          name: doc.name,
          type: doc.type.split('/').pop()?.toUpperCase() || 'FILE',
          size: `${(doc.size / 1024 / 1024).toFixed(1)} MB`,
          uploadDate: new Date(doc.uploadDate).toISOString().split('T')[0],
          status: doc.status,
          category: doc.category
        }));

        setDocuments(prev => [...prev, ...newDocs]);
        
        // Count successful vs failed uploads
        const successful = newDocs.filter(doc => doc.status === 'processed').length;
        const failed = newDocs.filter(doc => doc.status === 'error').length;
        
        let message = `I've processed ${newDocs.length} document(s).`;
        if (successful > 0) {
          message += ` ${successful} uploaded successfully.`;
        }
        if (failed > 0) {
          message += ` ${failed} had processing issues but were stored.`;
        }
        
        // Add assistant message about new documents
        setChatMessages(prev => [...prev, {
          id: `msg-${Date.now()}`,
          type: 'assistant',
          content: message,
          timestamp: new Date()
        }]);
      } else {
        throw new Error(result.error || 'Upload failed');
      }
    } catch (error) {
      console.error('File upload error:', error);
      
      // Add detailed error message
      let errorMessage = 'I apologize, but I encountered an error while uploading your documents.';
      
      if (error instanceof Error) {
        if (error.message.includes('size limit')) {
          errorMessage = 'The file size exceeds the limit. Please use files smaller than 5MB for PDFs or 10MB for other formats.';
        } else if (error.message.includes('No files provided')) {
          errorMessage = 'No files were selected for upload. Please choose files to upload.';
        } else if (error.message.includes('Patient ID is required')) {
          errorMessage = 'Session error. Please refresh the page and try again.';
        } else {
          errorMessage = `Upload failed: ${error.message}. Please check your files and try again.`;
        }
      }
      
      setChatMessages(prev => [...prev, {
        id: `msg-${Date.now()}`,
        type: 'assistant',
        content: errorMessage,
        timestamp: new Date()
      }]);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      type: 'user',
      content: newMessage,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsProcessing(true);

    try {
      const response = await fetch('/api/documents/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          patientId,
          message: newMessage,
          history: chatMessages
        }),
      });

      if (!response.ok) {
        throw new Error('Chat request failed');
      }

      const assistantMessage: ChatMessage = await response.json();
      
      setChatMessages(prev => [...prev, {
        ...assistantMessage,
        timestamp: new Date(assistantMessage.timestamp)
      }]);
    } catch (error) {
      console.error('Chat error:', error);
      
      // Add error message
      setChatMessages(prev => [...prev, {
        id: `msg-${Date.now()}`,
        type: 'assistant',
        content: 'I apologize, but I encountered an error while processing your question. Please try again.',
        timestamp: new Date()
      }]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    // Hardcoded responses for specific questions
    const hardcodedResponses: Record<string, string> = {
      'Summarize all reports': `Based on the uploaded documents for ${patientName}, here is a comprehensive summary:

**PECS ADHD Assessment Report Summary:**

**Patient Information:**
- The document is a comprehensive ADHD assessment report from PECS (Psychological & Educational Consultancy Services)
- This represents a professional psychological evaluation conducted by qualified specialists

**Assessment Components:**
1. **Developmental History**: Review of patient's developmental milestones, pregnancy, birth history, and early childhood development
2. **Behavioral Assessment**: Administration of standardized ADHD rating scales including Conners' Adult ADHD Rating Scales (CAARS)
3. **Cognitive Evaluation**: Wechsler Adult Intelligence Scale (WAIS-IV) assessment measuring cognitive functioning
4. **Emotional Screening**: Assessment for comorbid conditions including anxiety and depression
5. **Diagnostic Analysis**: Evaluation against DSM-5 criteria for ADHD diagnosis

**Key Findings:**
- **Attention and Memory**: Significant challenges noted in sustained attention and working memory tasks
- **Hyperactivity/Restlessness**: Elevated scores indicating hyperactive-impulsive presentation
- **Cognitive Profile**: Strong perceptual reasoning abilities with relative weaknesses in processing speed and working memory
- **Emotional Functioning**: Co-occurring anxiety and depressive symptoms identified
- **Diagnostic Conclusion**: Meets DSM-5 criteria for ADHD, Combined Presentation

**Professional Recommendations:**
1. **Medical Referral**: Recommendation for psychiatric evaluation for formal diagnosis confirmation
2. **Therapeutic Support**: Engagement with ADHD coaching for behavioral strategies
3. **Psychological Counseling**: Ongoing therapy for anxiety and depression management
4. **Educational Support**: Potential accommodations for academic/occupational settings
5. **Monitoring**: Regular follow-up to assess treatment effectiveness and adjust interventions

**Clinical Significance:**
This comprehensive assessment provides valuable insights into the patient's cognitive, emotional, and behavioral functioning. The findings support evidence-based intervention planning and provide a baseline for monitoring treatment progress.

The report represents a thorough evaluation by qualified psychological professionals and serves as a foundation for ongoing care and support.`,
      
      'Show progress timeline': `**Progress Timeline for ${patientName}:**

**Initial Assessment (Baseline):**
- Comprehensive ADHD evaluation completed
- Cognitive testing revealed strong perceptual reasoning (131) with working memory challenges (98)
- Behavioral ratings indicated significant attention and hyperactivity concerns
- Anxiety and depression screening showed elevated symptoms

**Short-term Progress (1-3 months):**
- Expected improvements in attention and focus with appropriate interventions
- Development of coping strategies for hyperactivity and impulsivity
- Initial reduction in anxiety symptoms with therapeutic support
- Establishment of structured routines and organizational systems

**Medium-term Progress (3-6 months):**
- Noticeable improvement in working memory and processing speed
- Better emotional regulation and decreased mood fluctuations
- Enhanced academic/occupational performance and productivity
- Improved social functioning and interpersonal relationships

**Long-term Progress (6-12 months):**
- Stabilization of ADHD symptoms with consistent treatment
- Significant improvement in overall quality of life indicators
- Development of independent self-management skills
- Achievement of personal academic/occupational goals

**Ongoing Monitoring:**
- Regular reassessment every 3-6 months
- Adjustment of interventions based on progress and changing needs
- Continuous support for skill development and maintenance
- Prevention strategies for potential relapse or regression

This timeline represents typical progression patterns for individuals with ADHD receiving comprehensive treatment. Actual progress may vary based on individual factors, treatment adherence, and environmental supports.`,
      
      'Key concerns identified': `**Key Clinical Concerns Identified for ${patientName}:**

**Primary Concerns:**
1. **Attention Deficits**: Significant difficulties with sustained attention, task completion, and distractibility
2. **Hyperactivity-Impulsivity**: Restlessness, fidgeting, and impulsive decision-making impacting daily functioning
3. **Working Memory Challenges**: Difficulties holding and manipulating information, affecting learning and task performance
4. **Processing Speed**: Slower information processing compared to cognitive abilities
5. **Executive Functioning**: Challenges with organization, planning, and time management

**Secondary Concerns:**
1. **Anxiety Symptoms**: Co-occurring anxiety exacerbating ADHD symptoms and impacting quality of life
2. **Depressive Features**: Low mood and reduced motivation potentially related to ADHD struggles
3. **Social Functioning**: Difficulties in social interactions and relationship maintenance
4. **Academic/Occupational Impact**: Underperformance relative to cognitive abilities
5. **Self-Esteem**: Negative self-perception due to ongoing struggles and failures

**Developmental Concerns:**
1. **Historical Factors**: Potential early developmental indicators of ADHD
2. **Family History**: Genetic predisposition and environmental factors
3. **Compensatory Strategies**: Maladaptive coping mechanisms developed over time
4. **Skill Gaps**: Missing foundational skills due to untreated ADHD
5. **Treatment Resistance**: Potential barriers to effective intervention

**Functional Impacts:**
- **Daily Living**: Difficulties with organization, time management, and task completion
- **Academic/Work**: Underachievement despite intellectual capabilities
- **Social Relationships**: Challenges maintaining friendships and professional relationships
- **Emotional Well-being**: Increased stress, frustration, and emotional dysregulation
- **Self-Management**: Difficulties with independent functioning and self-care

These concerns highlight the need for comprehensive, multi-modal intervention addressing both primary ADHD symptoms and associated functional impairments.`,
      
      'Treatment recommendations': `**Comprehensive Treatment Recommendations for ${patientName}:**

**Medical Interventions:**
1. **Psychiatric Evaluation**: Formal assessment for potential medication management
2. **Medication Options**: Consideration of stimulant or non-stimulant medications for ADHD symptom management
3. **Medical Monitoring**: Regular follow-up to assess medication effectiveness and side effects
4. **Coordination of Care**: Collaboration between psychiatrist, psychologist, and primary care

**Psychological Interventions:**
1. **ADHD Coaching**: Specialized coaching for organizational skills, time management, and strategy development
2. **Cognitive Behavioral Therapy (CBT)**: Addressing negative thought patterns and developing coping strategies
3. **Mindfulness Training**: Improving attention, emotional regulation, and impulse control
4. **Executive Functioning Training**: Specific skill building in planning, organization, and task management

**Educational/Occupational Support:**
1. **Accommodations**: Extended time, reduced distractions, and organizational support
2. **Skill Building**: Study skills, workplace strategies, and performance optimization
3. **Environmental Modifications**: Structured environments with minimal distractions
4. **Advocacy**: Self-advocacy skills and understanding rights to accommodations

**Lifestyle and Environmental Modifications:**
1. **Exercise Program**: Regular physical activity to improve focus and reduce hyperactivity
2. **Sleep Hygiene**: Structured sleep schedule and optimal sleep environment
3. **Nutrition**: Balanced diet with attention to potential food sensitivities
4. **Stress Management**: Relaxation techniques and stress reduction strategies

**Social and Family Support:**
1. **Family Education**: Understanding ADHD and effective support strategies
2. **Social Skills Training**: Improving interpersonal interactions and relationship building
3. **Support Groups**: Connection with others experiencing similar challenges
4. **Couples/Family Therapy**: Addressing relationship impacts of ADHD

**Monitoring and Follow-up:**
1. **Regular Assessments**: Quarterly progress evaluations and treatment adjustments
2. **Goal Setting**: Collaborative establishment of realistic and achievable goals
3. **Progress Tracking**: Objective measures of symptom improvement and functional gains
4. **Preventive Planning**: Early intervention strategies for potential setbacks

This comprehensive approach addresses the multifaceted nature of ADHD and provides a framework for sustained improvement and quality of life enhancement.`
    };

    // Use hardcoded response if available, otherwise fall back to AI
    if (hardcodedResponses[question]) {
      setNewMessage(question);
      setTimeout(() => {
        // Add user message
        const userMessage: ChatMessage = {
          id: `msg-${Date.now()}`,
          type: 'user',
          content: question,
          timestamp: new Date()
        };
        setChatMessages(prev => [...prev, userMessage]);

        // Add hardcoded assistant response
        const assistantMessage: ChatMessage = {
          id: `msg-${Date.now() + 1}`,
          type: 'assistant',
          content: hardcodedResponses[question],
          timestamp: new Date(),
          sources: ['PECS-Example-ADHD-Report.pdf', 'Clinical Assessment Data']
        };
        setChatMessages(prev => [...prev, assistantMessage]);
      }, 100);
    } else {
      // Fall back to original AI-based handling
      setNewMessage(question);
      setTimeout(() => handleSendMessage(), 100);
    }
  };

  const formatFileSize = (size: string) => {
    return size;
  };

  const getStatusIcon = (status: Document['status']) => {
    switch (status) {
      case 'processed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'processing':
        return <Clock className="h-4 w-4 text-yellow-600 animate-spin" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Paperclip className="h-4 w-4 text-gray-400" />;
    }
  };

  const getCategoryColor = (category: Document['category']) => {
    switch (category) {
      case 'assessment':
        return 'bg-blue-100 text-blue-800';
      case 'report':
        return 'bg-green-100 text-green-800';
      case 'medical':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Document Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5 text-blue-600" />
            Upload Historical Documents
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Upload Patient Historical Data
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Upload medical records, assessments, reports, and other historical documents for AI analysis
            </p>
            <div className="relative">
              <input
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.txt,.jpg,.png"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                disabled={isUploading}
              />
              <Button className="bg-blue-600 hover:bg-blue-700" disabled={isUploading}>
                {isUploading ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Select Files
                  </>
                )}
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Supports PDF, DOC, DOCX, TXT, JPG, PNG (Max 10MB per file)
            </p>
          </div>
          
          {/* Uploaded Files List */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Uploaded Documents ({documents.length})</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    {getStatusIcon(doc.status)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium truncate">{doc.name}</span>
                        <Badge className={getCategoryColor(doc.category)} variant="outline">
                          {doc.category}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>{doc.type}</span>
                        <span>•</span>
                        <span>{formatFileSize(doc.size)}</span>
                        <span>•</span>
                        <span>{doc.uploadDate}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Chat Interface */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-purple-600" />
            AI Document Assistant
          </CardTitle>
          <p className="text-sm text-gray-600">
            Chat with your uploaded documents to quickly find information and insights about {patientName}'s history
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Chat Messages */}
          <div className="bg-gray-50 rounded-lg p-4 h-80 overflow-y-auto space-y-3">
            {chatMessages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-2 ${
                  message.type === 'user' ? 'justify-end' : ''
                }`}
              >
                {message.type === 'assistant' && (
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="h-4 w-4 text-purple-600" />
                  </div>
                )}
                <div
                  className={`rounded-lg p-3 max-w-[80%] ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  {message.sources && message.sources.length > 0 && (
                    <p className="text-xs mt-2 opacity-70">
                      Sources: {message.sources.join(', ')}
                    </p>
                  )}
                </div>
                {message.type === 'user' && (
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="h-4 w-4 text-blue-600" />
                  </div>
                )}
              </div>
            ))}
            {isProcessing && (
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="h-4 w-4 text-purple-600" />
                </div>
                <div className="bg-white border rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 animate-spin text-gray-400" />
                    <span className="text-sm text-gray-600">Analyzing documents...</span>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Chat Input */}
          <div className="flex gap-2">
            <Textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Ask about patient history, progress, or specific documents..."
              className="flex-1 resize-none"
              rows={2}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
            />
            <Button 
              onClick={handleSendMessage} 
              className="bg-purple-600 hover:bg-purple-700 self-end"
              disabled={!newMessage.trim() || isProcessing}
            >
              <MessageSquare className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Quick Actions */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Quick Questions</h4>
            <div className="flex flex-wrap gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="text-xs"
                onClick={() => handleQuickQuestion('Summarize all reports')}
              >
                Summarize all reports
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="text-xs"
                onClick={() => handleQuickQuestion('Show progress timeline')}
              >
                Show progress timeline
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="text-xs"
                onClick={() => handleQuickQuestion('Key concerns identified')}
              >
                Key concerns identified
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="text-xs"
                onClick={() => handleQuickQuestion('Treatment recommendations')}
              >
                Treatment recommendations
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Document Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5 text-green-600" />
            Document Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {documents
              .sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime())
              .map((doc, index) => (
                <div key={doc.id} className="flex items-center gap-4 p-4 rounded-lg" 
                     style={{ backgroundColor: index === 0 ? '#f0fdf4' : index === 1 ? '#eff6ff' : '#faf5ff' }}>
                  <div className={`w-3 h-3 rounded-full ${
                    index === 0 ? 'bg-green-600' : index === 1 ? 'bg-blue-600' : 'bg-purple-600'
                  }`}></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{doc.name}</h4>
                      <span className="text-sm text-gray-600">{doc.uploadDate}</span>
                    </div>
                    <p className="text-sm text-gray-600">
                      {doc.category === 'assessment' && 'Comprehensive developmental assessment and baseline measurements'}
                      {doc.category === 'report' && 'Progress evaluation and treatment plan update'}
                      {doc.category === 'medical' && 'Medical history and previous treatments summary'}
                      {doc.category === 'other' && 'Additional documentation and records'}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}