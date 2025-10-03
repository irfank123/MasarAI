import { NextRequest, NextResponse } from 'next/server';
import { SessionNote, ProgressMetric, SkillArea } from '@/lib/types';
import ZAI from 'z-ai-web-dev-sdk';

// Knowledge base for keyword identification
const skillAreaKeywords = {
  'Fine Motor': ['pencil', 'grip', 'drawing', 'writing', 'grasp', 'finger', 'hand', 'cutting', 'buttoning', 'tying'],
  'Gross Motor': ['balance', 'walking', 'running', 'jumping', 'climbing', 'kicking', 'throwing', 'catching', 'hopping', 'skipping'],
  'Communication': ['words', 'spoke', 'said', 'sentences', 'talked', 'speech', 'language', 'vocabulary', 'expressive', 'receptive'],
  'Social Skills': ['shared', 'played with', 'friend', 'looked at', 'interaction', 'sharing', 'cooperation', 'eye contact', 'turn-taking', 'group']
};

// Mock sentiment analysis using z-ai-web-dev-sdk
async function analyzeSentiment(text: string): Promise<{ label: string; score: number }> {
  try {
    const zai = await ZAI.create();
    
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a sentiment analysis expert. Analyze the given text and respond with ONLY a JSON object containing "label" (positive, negative, or neutral) and "score" (a number between -1 and 1, where -1 is very negative, 0 is neutral, and 1 is very positive).'
        },
        {
          role: 'user',
          content: `Analyze this therapy session note for sentiment: "${text}"`
        }
      ],
      temperature: 0.1,
      max_tokens: 50
    });

    const responseText = completion.choices[0]?.message?.content || '';
    
    try {
      const result = JSON.parse(responseText);
      return {
        label: result.label || 'neutral',
        score: typeof result.score === 'number' ? Math.max(-1, Math.min(1, result.score)) : 0
      };
    } catch (parseError) {
      // Fallback to simple keyword-based sentiment
      const positiveWords = ['improved', 'progress', 'good', 'excellent', 'successful', 'achieved', 'mastered'];
      const negativeWords = ['difficulty', 'struggle', 'frustrated', 'failed', 'poor', 'declined', 'regressed'];
      
      const lowerText = text.toLowerCase();
      const positiveCount = positiveWords.filter(word => lowerText.includes(word)).length;
      const negativeCount = negativeWords.filter(word => lowerText.includes(word)).length;
      
      let score = 0;
      if (positiveCount > negativeCount) score = 0.5;
      else if (negativeCount > positiveCount) score = -0.5;
      
      return {
        label: score > 0 ? 'positive' : score < 0 ? 'negative' : 'neutral',
        score
      };
    }
  } catch (error) {
    console.error('Sentiment analysis failed:', error);
    // Fallback to neutral
    return { label: 'neutral', score: 0 };
  }
}

function identifySkillAreas(text: string): SkillArea[] {
  const lowerText = text.toLowerCase();
  const identifiedAreas: SkillArea[] = [];
  
  for (const [skillArea, keywords] of Object.entries(skillAreaKeywords)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      identifiedAreas.push(skillArea as SkillArea);
    }
  }
  
  return identifiedAreas;
}

export async function POST(request: NextRequest) {
  try {
    const sessionNote: SessionNote = await request.json();
    
    if (!sessionNote.noteText || !sessionNote.patientId) {
      return NextResponse.json(
        { error: 'Missing required fields: noteText and patientId' },
        { status: 400 }
      );
    }

    const skillAreas = identifySkillAreas(sessionNote.noteText);
    const progressMetrics: ProgressMetric[] = [];

    for (const skillArea of skillAreas) {
      const sentiment = await analyzeSentiment(sessionNote.noteText);
      
      // Convert sentiment to score (-1 to 1)
      let score = 0;
      if (sentiment.label === 'positive') score = Math.max(0.3, sentiment.score);
      else if (sentiment.label === 'negative') score = Math.min(-0.3, sentiment.score);
      else score = sentiment.score;

      const progressMetric: ProgressMetric = {
        patientId: sessionNote.patientId,
        date: sessionNote.date,
        skillArea,
        score,
        summary: `${skillArea} progress analysis: ${sentiment.label} sentiment detected`
      };

      progressMetrics.push(progressMetric);
    }

    return NextResponse.json(progressMetrics);
  } catch (error) {
    console.error('Analysis failed:', error);
    return NextResponse.json(
      { error: 'Failed to analyze session note' },
      { status: 500 }
    );
  }
}