import { NextRequest, NextResponse } from 'next/server';
import { ProgressMetric, Recommendation, KnowledgeBaseItem, SkillArea } from '@/lib/types';

// Mock knowledge base for therapy recommendations
const knowledgeBase: KnowledgeBaseItem[] = [
  {
    keywords: ["share", "talking", "open", "express", "communicate"],
    skillArea: "Willingness to Share",
    recommendationText: "Create a safe and supportive environment that encourages sharing. Use positive reinforcement when the patient expresses thoughts or feelings.",
    evidenceSource: "Child Psychology Journal, 2023",
    conversationStarters: [
      "What was something that made you smile this week?",
      "Can you tell me about a time when you felt proud of yourself?",
      "What's something you'd like to learn more about?"
    ]
  },
  {
    keywords: ["mood", "emotions", "feelings", "happy", "sad", "angry"],
    skillArea: "Mood Changes",
    recommendationText: "Implement mood tracking exercises and emotional regulation techniques. Use visual aids to help identify and express different emotions.",
    evidenceSource: "Emotional Development Handbook, 2022",
    conversationStarters: [
      "How did you feel during our last session?",
      "What activities help you feel calm and happy?",
      "Can you show me what different emotions look like?"
    ]
  },
  {
    keywords: ["progress", "improvement", "better", "good", "excellent"],
    skillArea: "Doctor Notes Quantified",
    recommendationText: "Continue detailed documentation of observable behaviors and progress. Use standardized assessment tools to quantify improvements objectively.",
    evidenceSource: "Clinical Documentation Standards, 2023",
    conversationStarters: [
      "What do you think has been most helpful in our sessions?",
      "Is there anything you'd like to do more of or less of?",
      "What goals would you like to work on next?"
    ]
  },
  {
    keywords: ["words", "spoke", "said", "sentences", "talked"],
    skillArea: "Communication",
    recommendationText: "Use picture cards (PECS) to encourage two-word requests. Implement daily reading routines with interactive questions.",
    evidenceSource: "Speech Therapy Weekly, 2021",
    conversationStarters: [
      "Can you tell me about your favorite toy or game?",
      "What did you do over the weekend?",
      "How would you describe this picture to a friend?"
    ]
  },
  {
    keywords: ["shared", "played with", "friend", "looked at"],
    skillArea: "Social Skills",
    recommendationText: "Practice turn-taking with a simple board game. Use social stories to reinforce appropriate peer interactions.",
    evidenceSource: "Social Development Guide, 2023",
    conversationStarters: [
      "Who is someone you enjoy playing with?",
      "What makes a good friend?",
      "Can you tell me about a time when you helped someone?"
    ]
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
        evidenceSource: knowledgeItem.evidenceSource,
        conversationStarters: knowledgeItem.conversationStarters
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
        evidenceSource: "Best Practices in Pediatric Therapy, 2023",
        conversationStarters: [
          "What do you enjoy most about our sessions?",
          "What would you like to accomplish next?",
          "How can we make our activities even more fun?"
        ]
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