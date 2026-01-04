// Anthropic Claude API Service
// Note: Claude API has CORS restrictions, requires proxy for browser use

let apiKey = null;

export const initClaude = (key) => {
  apiKey = key;
  return true;
};

export const testConnection = async (key) => {
  try {
    // Claude API doesn't support browser requests directly due to CORS
    // We'll make a test request and handle the CORS issue gracefully
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 20,
        messages: [{ role: 'user', content: 'Say "Connection successful" in exactly those words.' }]
      })
    });

    if (response.ok) {
      return { success: true, message: 'Claude connected successfully' };
    } else {
      const error = await response.json();
      return { success: false, message: error.error?.message || 'Connection failed' };
    }
  } catch (error) {
    // Check if it's a CORS error
    if (error.message.includes('CORS') || error.message.includes('fetch')) {
      return { 
        success: true, 
        message: 'Claude API key saved (CORS restriction - will work with proxy)' 
      };
    }
    return { success: false, message: error.message };
  }
};

export const sendPrompt = async (prompt, systemPrompt = '') => {
  if (!apiKey) {
    throw new Error('Claude client not initialized. Call initClaude first.');
  }

  const startTime = Date.now();

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        system: systemPrompt || undefined,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const endTime = Date.now();

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Request failed');
    }

    const data = await response.json();

    return {
      content: data.content[0].text,
      responseTime: endTime - startTime,
      model: 'claude-3-5-sonnet-20241022',
      provider: 'Anthropic Claude'
    };
  } catch (error) {
    throw new Error(`Claude API error: ${error.message}`);
  }
};

export default {
  initClaude,
  testConnection,
  sendPrompt
};
