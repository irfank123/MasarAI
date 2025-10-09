export interface Patient {
  id: string;
  name: string;
  dateOfBirth: string;
  diagnosis: string;
}

export interface SessionNote {
  id: string;
  patientId: string;
  date: string;
  noteText: string;
  points?: number;
  isActive?: boolean;
  sessionNumber?: number;
}

export type SkillArea = 'Willingness to Share' | 'Mood Changes' | 'Doctor Notes Quantified' | 'Communication' | 'Social Skills';

export interface ProgressMetric {
  patientId: string;
  date: string;
  skillArea: SkillArea;
  score: number;
  summary: string;
  sessionId?: string;
}

export interface Recommendation {
  skillArea: SkillArea;
  recommendationText: string;
  evidenceSource: string;
  conversationStarters?: string[];
}

export interface KnowledgeBaseItem {
  keywords: string[];
  skillArea: SkillArea;
  recommendationText: string;
  evidenceSource: string;
}

export interface SessionTracking {
  sessionId: string;
  patientId: string;
  sessionNumber: number;
  date: string;
  startTime: string;
  endTime?: string;
  isActive: boolean;
  points: number;
  activities: string[];
  mood: string;
  willingnessToShare: number;
  notes: string;
}