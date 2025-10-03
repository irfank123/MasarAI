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
}

export type SkillArea = 'Fine Motor' | 'Gross Motor' | 'Communication' | 'Social Skills';

export interface ProgressMetric {
  patientId: string;
  date: string;
  skillArea: SkillArea;
  score: number;
  summary: string;
}

export interface Recommendation {
  skillArea: SkillArea;
  recommendationText: string;
  evidenceSource: string;
}

export interface KnowledgeBaseItem {
  keywords: string[];
  skillArea: SkillArea;
  recommendationText: string;
  evidenceSource: string;
}