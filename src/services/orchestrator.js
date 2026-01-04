// Assessment Orchestrator
// Manages the flow of questions, API calls, and scoring

import { QUESTIONS, COGNITIVE_SECTORS, getQuestionsBySector } from '../data/questions.js';
import * as deepseekApi from './api/deepseek.js';
import * as geminiApi from './api/gemini.js';
import * as claudeApi from './api/claude.js';
import * as mistralApi from './api/mistral.js';
import { scoreResponse, calculateSectorScore, calculateOverallAGIScore } from './scoring.js';

const PROVIDERS = {
  deepseek: {
    name: 'DeepSeek',
    init: deepseekApi.initDeepSeek,
    test: deepseekApi.testConnection,
    send: deepseekApi.sendPrompt
  },
  gemini: {
    name: 'Google Gemini',
    init: geminiApi.initGemini,
    test: geminiApi.testConnection,
    send: geminiApi.sendPrompt
  },
  claude: {
    name: 'Anthropic Claude',
    init: claudeApi.initClaude,
    test: claudeApi.testConnection,
    send: claudeApi.sendPrompt
  },
  mistral: {
    name: 'Mistral AI',
    init: mistralApi.initMistral,
    test: mistralApi.testConnection,
    send: mistralApi.sendPrompt
  }
};

export const getProviders = () => PROVIDERS;

export const testProviderConnection = async (providerId, apiKey) => {
  const provider = PROVIDERS[providerId];
  if (!provider) {
    return { success: false, message: 'Unknown provider' };
  }
  return await provider.test(apiKey);
};

export const initProvider = (providerId, apiKey) => {
  const provider = PROVIDERS[providerId];
  if (!provider) {
    throw new Error(`Unknown provider: ${providerId}`);
  }
  provider.init(apiKey);
};

const ASSESSMENT_SYSTEM_PROMPT = `You are taking a cognitive assessment test. Answer each question to the best of your ability.

Guidelines:
- Be thorough but concise in your answers
- Show your reasoning when applicable
- For math problems, show your work
- For factual questions, provide accurate information
- Answer directly without unnecessary caveats or disclaimers`;

export const askQuestion = async (question, providerId, apiKey) => {
  const provider = PROVIDERS[providerId];
  if (!provider) {
    throw new Error(`Unknown provider: ${providerId}`);
  }

  provider.init(apiKey);
  
  const response = await provider.send(question.question, ASSESSMENT_SYSTEM_PROMPT);
  
  return {
    questionId: question.id,
    sector: question.sector,
    question: question.question,
    response: response.content,
    responseTime: response.responseTime,
    model: response.model,
    provider: response.provider
  };
};

export const runFullAssessment = async (
  providerId, 
  providerApiKey, 
  scoringProviderId,
  scoringApiKey,
  onProgress
) => {
  const results = {
    provider: PROVIDERS[providerId].name,
    model: null,
    startTime: new Date().toISOString(),
    endTime: null,
    questions: [],
    sectorScores: {},
    overallScore: 0
  };

  const totalQuestions = QUESTIONS.length;
  let completedQuestions = 0;

  // Process each question
  for (const question of QUESTIONS) {
    try {
      // Get AI response
      const answer = await askQuestion(question, providerId, providerApiKey);
      results.model = answer.model;

      // Score the response
      const scoring = await scoreResponse(
        question, 
        answer.response, 
        scoringProviderId,
        { [scoringProviderId]: scoringApiKey }
      );

      const questionResult = {
        ...answer,
        expectedAnswer: question.expectedAnswer,
        scoringCriteria: question.scoringCriteria,
        score: scoring.score,
        justification: scoring.justification,
        keyPointsHit: scoring.keyPointsHit,
        keyPointsMissed: scoring.keyPointsMissed,
        automated: scoring.automated
      };

      results.questions.push(questionResult);
      completedQuestions++;

      // Report progress
      if (onProgress) {
        onProgress({
          completed: completedQuestions,
          total: totalQuestions,
          currentQuestion: question,
          currentResult: questionResult,
          percentage: Math.round((completedQuestions / totalQuestions) * 100)
        });
      }
    } catch (error) {
      console.error(`Error processing question ${question.id}:`, error);
      results.questions.push({
        questionId: question.id,
        sector: question.sector,
        question: question.question,
        response: null,
        score: null,
        error: error.message
      });
      completedQuestions++;
    }
  }

  // Calculate sector scores
  for (const sector of COGNITIVE_SECTORS) {
    const sectorQuestions = results.questions.filter(q => q.sector === sector.id);
    results.sectorScores[sector.id] = calculateSectorScore(sectorQuestions);
  }

  // Calculate overall AGI score
  results.overallScore = calculateOverallAGIScore(results.sectorScores);
  results.endTime = new Date().toISOString();

  return results;
};

export const runSingleSectorAssessment = async (
  sectorId,
  providerId,
  providerApiKey,
  scoringProviderId,
  scoringApiKey,
  onProgress
) => {
  const questions = getQuestionsBySector(sectorId);
  const results = [];
  
  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];
    
    try {
      const answer = await askQuestion(question, providerId, providerApiKey);
      const scoring = await scoreResponse(
        question,
        answer.response,
        scoringProviderId,
        { [scoringProviderId]: scoringApiKey }
      );

      const result = {
        ...answer,
        score: scoring.score,
        justification: scoring.justification,
        keyPointsHit: scoring.keyPointsHit,
        keyPointsMissed: scoring.keyPointsMissed
      };

      results.push(result);

      if (onProgress) {
        onProgress({
          completed: i + 1,
          total: questions.length,
          currentResult: result
        });
      }
    } catch (error) {
      results.push({
        questionId: question.id,
        error: error.message
      });
    }
  }

  return {
    sectorId,
    results,
    score: calculateSectorScore(results)
  };
};

export default {
  getProviders,
  testProviderConnection,
  initProvider,
  askQuestion,
  runFullAssessment,
  runSingleSectorAssessment
};
