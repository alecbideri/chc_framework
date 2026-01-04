// Google Gemini API Service

import { GoogleGenerativeAI } from '@google/generative-ai';

let client = null;
let model = null;

export const initGemini = (apiKey) => {
  client = new GoogleGenerativeAI(apiKey);
  model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });
  return client;
};

export const testConnection = async (apiKey) => {
  try {
    const testClient = new GoogleGenerativeAI(apiKey);
    const testModel = testClient.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const result = await testModel.generateContent('Say "Connection successful" in exactly those words.');
    const response = await result.response;
    
    return { success: true, message: 'Gemini connected successfully' };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

export const sendPrompt = async (prompt, systemPrompt = '') => {
  if (!model) {
    throw new Error('Gemini client not initialized. Call initGemini first.');
  }

  const fullPrompt = systemPrompt ? `${systemPrompt}\n\n${prompt}` : prompt;
  
  const startTime = Date.now();
  
  const result = await model.generateContent(fullPrompt);
  const response = await result.response;
  
  const endTime = Date.now();

  return {
    content: response.text(),
    responseTime: endTime - startTime,
    model: 'gemini-1.5-flash',
    provider: 'Google Gemini'
  };
};

export default {
  initGemini,
  testConnection,
  sendPrompt
};
