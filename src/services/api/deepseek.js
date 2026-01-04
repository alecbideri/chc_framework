// DeepSeek API Service
// Uses OpenAI-compatible SDK with DeepSeek base URL

import OpenAI from 'openai';

let client = null;

export const initDeepSeek = (apiKey) => {
  client = new OpenAI({
    baseURL: 'https://api.deepseek.com',
    apiKey: apiKey,
    dangerouslyAllowBrowser: true
  });
  return client;
};

export const testConnection = async (apiKey) => {
  try {
    const testClient = new OpenAI({
      baseURL: 'https://api.deepseek.com',
      apiKey: apiKey,
      dangerouslyAllowBrowser: true
    });
    
    const response = await testClient.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: 'Say "Connection successful" in exactly those words.' }],
      max_tokens: 20
    });
    
    return { success: true, message: 'DeepSeek connected successfully' };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

export const sendPrompt = async (prompt, systemPrompt = '') => {
  if (!client) {
    throw new Error('DeepSeek client not initialized. Call initDeepSeek first.');
  }

  const messages = [];
  if (systemPrompt) {
    messages.push({ role: 'system', content: systemPrompt });
  }
  messages.push({ role: 'user', content: prompt });

  const startTime = Date.now();
  
  const response = await client.chat.completions.create({
    model: 'deepseek-chat',
    messages: messages,
    temperature: 0.7,
    max_tokens: 1024
  });

  const endTime = Date.now();

  return {
    content: response.choices[0].message.content,
    responseTime: endTime - startTime,
    model: 'deepseek-chat',
    provider: 'DeepSeek'
  };
};

export default {
  initDeepSeek,
  testConnection,
  sendPrompt
};
