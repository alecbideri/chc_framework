// Mistral AI API Service

import { Mistral } from '@mistralai/mistralai';

let client = null;

export const initMistral = (apiKey) => {
  client = new Mistral({ apiKey: apiKey });
  return client;
};

export const testConnection = async (apiKey) => {
  try {
    const testClient = new Mistral({ apiKey: apiKey });
    
    const response = await testClient.chat.complete({
      model: 'mistral-large-latest',
      messages: [{ role: 'user', content: 'Say "Connection successful" in exactly those words.' }]
    });
    
    return { success: true, message: 'Mistral connected successfully' };
  } catch (error) {
    return { success: false, message: error.message };
  }
};

export const sendPrompt = async (prompt, systemPrompt = '') => {
  if (!client) {
    throw new Error('Mistral client not initialized. Call initMistral first.');
  }

  const messages = [];
  if (systemPrompt) {
    messages.push({ role: 'system', content: systemPrompt });
  }
  messages.push({ role: 'user', content: prompt });

  const startTime = Date.now();
  
  const response = await client.chat.complete({
    model: 'mistral-large-latest',
    messages: messages
  });

  const endTime = Date.now();

  return {
    content: response.choices[0].message.content,
    responseTime: endTime - startTime,
    model: 'mistral-large-latest',
    provider: 'Mistral AI'
  };
};

export default {
  initMistral,
  testConnection,
  sendPrompt
};
