import { NextRequest, NextResponse } from 'next/server';
import { ProgressMetric, Recommendation, KnowledgeBaseItem, SkillArea } from '@/lib/types';

// Mock knowledge base for therapy recommendations
const knowledgeBase: KnowledgeBaseItem[] = [
  {
    keywords: ["pencil", "grip", "drawing", "writing"],
    skillArea: "Fine Motor",
    recommendationText: "Practice pincer grasp exercises with play-doh and therapeutic putty. Use pencil grips and encourage coloring activities.",
    evidenceSource: "Fine Motor Skills Handbook, 2022"
  },
  {
    keywords: ["balance", "walking", "running", "jumping"],
    skillArea: "Gross Motor",
    recommendationText: "Set up a simple obstacle course using pillows and chairs. Practice balance beams and hopping games.",
    evidenceSource: "Pediatric PT Journal, 2023"
  },
  {
    keywords: ["words", "spoke", "said", "sentences", "talked"],
    skillArea: "Communication",
    recommendationText: "Use picture cards (PECS) to encourage two-word requests. Implement daily reading routines with interactive questions.",
    evidenceSource: "Speech Therapy Weekly, 2021"
  },
  {
    keywords: ["shared", "played with", "friend", "looked at"],
    skillArea: "Social Skills",
    recommendationText: "Practice turn-taking with a simple board game. Use social stories to reinforce appropriate peer interactions.",
    evidenceSource: "Social Development Guide, 2023"
  }
];

function getRecommendationsForMetrics(metrics: ProgressMetric[]): Recommendation[] {
  const recommendations: Recommendation[] = [];
  
  // Focus on areas with lower scores (0 or negative)
  const areasNeedingAttention = metrics
    .filter(metric => metric.score <= 0)
    .sort((a, b) => a.score - b.score); // Most negative first

  // Get unique skill areas that need attention
  const skillAreasNeedingAttention = [...new Set(areasNeedingAttention.map(m => m.skillArea))];
  
  for (const skillArea of skillAreasNeedingAttention) {
    const knowledgeItem = knowledgeBase.find(item => item.skillArea === skillArea);
    
    if (knowledgeItem) {
      recommendations.push({
        skillArea,
        recommendationText: knowledgeItem.recommendationText,
        evidenceSource: knowledgeItem.evidenceSource
      });
    }
  }
  
  // If no areas need attention, provide general positive reinforcement
  if (recommendations.length === 0 && metrics.length > 0) {
    const topSkillArea = metrics.reduce((prev, current) => 
      prev.score > current.score ? prev : current
    ).skillArea;
    
    const knowledgeItem = knowledgeBase.find(item => item.skillArea === topSkillArea);
    
    if (knowledgeItem) {
      recommendations.push({
        skillArea: topSkillArea,
        recommendationText: `Great progress in ${topSkillArea}! Continue with current activities and consider advanced variations to maintain momentum.`,
        evidenceSource: "Best Practices in Pediatric Therapy, 2023"
      });
    }
  }
  
  return recommendations;
}

export async function POST(request: NextRequest) {
  try {
    const metrics: ProgressMetric[] = await request.json();
    
    if (!Array.isArray(metrics)) {
      return NextResponse.json(
        { error: 'Invalid request body: expected array of ProgressMetric objects' },
        { status: 400 }
      );
    }

    const recommendations = getRecommendationsForMetrics(metrics);
    
    return NextResponse.json(recommendations);
  } catch (error) {
    console.error('Recommendation generation failed:', error);
    return NextResponse.json(
      { error: 'Failed to generate recommendations' },
      { status: 500 }
    );
  }
}