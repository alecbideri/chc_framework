// Automated Scoring Engine
// Uses AI to evaluate responses against expected answers and scoring criteria

import * as deepseekApi from './api/deepseek.js';
import * as geminiApi from './api/gemini.js';
import * as claudeApi from './api/claude.js';
import * as mistralApi from './api/mistral.js';

const SCORING_SYSTEM_PROMPT = `You are an expert evaluator for an AGI assessment test. Your job is to score AI responses against expected answers.

For each evaluation:
1. Compare the AI's response to the expected answer
2. Apply the scoring criteria provided
3. Return a score from 0 to 100
4. Provide a brief justification

Respond ONLY in this exact JSON format:
{
  "score": <number 0-100>,
  "justification": "<brief explanation of score>",
  "keyPointsHit": ["<point1>", "<point2>"],
  "keyPointsMissed": ["<point1>", "<point2>"]
}`;

export const scoreResponse = async (question, aiResponse, scoringProvider = 'gemini', apiKeys = {}) => {
  const evaluationPrompt = `
## Question Asked:
${question.question}

## Expected Answer:
${question.expectedAnswer}

## Scoring Criteria:
${question.scoringCriteria}

## AI's Response:
${aiResponse}

Evaluate the AI's response against the expected answer using the scoring criteria. Be fair but strict.`;

  try {
    let evaluatorResponse;
    
    // Use Gemini as default scorer since it's free tier friendly
    switch (scoringProvider) {
      case 'deepseek':
        if (!apiKeys.deepseek) throw new Error('DeepSeek API key not configured');
        deepseekApi.initDeepSeek(apiKeys.deepseek);
        evaluatorResponse = await deepseekApi.sendPrompt(evaluationPrompt, SCORING_SYSTEM_PROMPT);
        break;
      case 'gemini':
        if (!apiKeys.gemini) throw new Error('Gemini API key not configured');
        geminiApi.initGemini(apiKeys.gemini);
        evaluatorResponse = await geminiApi.sendPrompt(evaluationPrompt, SCORING_SYSTEM_PROMPT);
        break;
      case 'claude':
        if (!apiKeys.claude) throw new Error('Claude API key not configured');
        claudeApi.initClaude(apiKeys.claude);
        evaluatorResponse = await claudeApi.sendPrompt(evaluationPrompt, SCORING_SYSTEM_PROMPT);
        break;
      case 'mistral':
        if (!apiKeys.mistral) throw new Error('Mistral API key not configured');
        mistralApi.initMistral(apiKeys.mistral);
        evaluatorResponse = await mistralApi.sendPrompt(evaluationPrompt, SCORING_SYSTEM_PROMPT);
        break;
      default:
        throw new Error(`Unknown scoring provider: ${scoringProvider}`);
    }

    // Parse JSON response
    const content = evaluatorResponse.content;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        score: Math.min(100, Math.max(0, parsed.score)),
        justification: parsed.justification || 'No justification provided',
        keyPointsHit: parsed.keyPointsHit || [],
        keyPointsMissed: parsed.keyPointsMissed || [],
        automated: true
      };
    }
    
    // Fallback: try to extract just a number
    const numberMatch = content.match(/\b(\d{1,3})\b/);
    if (numberMatch) {
      return {
        score: Math.min(100, Math.max(0, parseInt(numberMatch[1]))),
        justification: content,
        keyPointsHit: [],
        keyPointsMissed: [],
        automated: true
      };
    }

    throw new Error('Could not parse scoring response');
  } catch (error) {
    console.error('Scoring error:', error);
    return {
      score: null,
      justification: `Scoring error: ${error.message}`,
      keyPointsHit: [],
      keyPointsMissed: [],
      automated: false,
      error: true
    };
  }
};

export const calculateSectorScore = (questionResults) => {
  const validResults = questionResults.filter(r => r.score !== null);
  if (validResults.length === 0) return 0;
  
  const totalScore = validResults.reduce((sum, r) => sum + r.score, 0);
  return Math.round(totalScore / validResults.length);
};

export const calculateOverallAGIScore = (sectorScores) => {
  const sectors = Object.values(sectorScores);
  if (sectors.length === 0) return 0;
  
  // Each sector is weighted equally at 12.5% (100% / 8 sectors)
  const totalScore = sectors.reduce((sum, score) => sum + score, 0);
  return Math.round(totalScore / sectors.length);
};

export const getScoreCategory = (score) => {
  if (score >= 80) return { label: 'Excellent', class: 'score-excellent', color: '#10B981' };
  if (score >= 60) return { label: 'Good', class: 'score-good', color: '#3B82F6' };
  if (score >= 40) return { label: 'Moderate', class: 'score-moderate', color: '#F59E0B' };
  return { label: 'Needs Improvement', class: 'score-low', color: '#EF4444' };
};

export default {
  scoreResponse,
  calculateSectorScore,
  calculateOverallAGIScore,
  getScoreCategory
};
