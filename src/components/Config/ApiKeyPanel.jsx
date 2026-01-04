import React, { useState } from 'react';
import { Key, Check, X, Loader2, Eye, EyeOff, Zap } from 'lucide-react';
import { testProviderConnection } from '../../services/orchestrator.js';

const PROVIDERS = [
  {
    id: 'deepseek',
    name: 'DeepSeek',
    color: 'from-blue-500 to-cyan-500',
    description: 'Fast and cost-effective',
    placeholder: 'sk-...'
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    color: 'from-blue-600 to-indigo-600',
    description: 'Free tier available',
    placeholder: 'AIza...'
  },
  {
    id: 'claude',
    name: 'Anthropic Claude',
    color: 'from-orange-500 to-amber-500',
    description: 'Most capable reasoning',
    placeholder: 'sk-ant-...'
  },
  {
    id: 'mistral',
    name: 'Mistral AI',
    color: 'from-purple-500 to-pink-500',
    description: 'European AI leader',
    placeholder: '...'
  }
];

const ApiKeyPanel = ({ apiKeys, setApiKeys, selectedProvider, setSelectedProvider, onStartAssessment }) => {
  const [showKeys, setShowKeys] = useState({});
  const [testStatus, setTestStatus] = useState({});
  const [testing, setTesting] = useState({});

  const handleKeyChange = (providerId, value) => {
    setApiKeys(prev => ({ ...prev, [providerId]: value }));
    // Reset test status when key changes
    setTestStatus(prev => ({ ...prev, [providerId]: null }));
  };

  const handleTestConnection = async (providerId) => {
    const key = apiKeys[providerId];
    if (!key) return;

    setTesting(prev => ({ ...prev, [providerId]: true }));

    try {
      const result = await testProviderConnection(providerId, key);
      setTestStatus(prev => ({ ...prev, [providerId]: result }));
    } catch (error) {
      setTestStatus(prev => ({
        ...prev,
        [providerId]: { success: false, message: error.message }
      }));
    } finally {
      setTesting(prev => ({ ...prev, [providerId]: false }));
    }
  };

  const toggleShowKey = (providerId) => {
    setShowKeys(prev => ({ ...prev, [providerId]: !prev[providerId] }));
  };

  const canStart = selectedProvider && apiKeys[selectedProvider];

  return (
    <div className="card p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gray-100 flex items-center justify-center">
          <Key className="w-5 h-5 text-primary-600" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900">API Configuration</h2>
          <p className="text-sm text-gray-500">Configure your AI provider API keys</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {PROVIDERS.map(provider => (
          <div
            key={provider.id}
            className={`relative rounded-xl border-2 transition-all duration-200 ${selectedProvider === provider.id
              ? 'border-primary-400 bg-primary-50/50'
              : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
          >
            {/* Provider Header */}
            <div
              className="p-4 cursor-pointer"
              onClick={() => setSelectedProvider(provider.id)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary-500 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{provider.name}</h3>
                    <p className="text-xs text-gray-500">{provider.description}</p>
                  </div>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 ${selectedProvider === provider.id
                  ? 'bg-primary-500 border-primary-500'
                  : 'border-gray-300'
                  } flex items-center justify-center`}>
                  {selectedProvider === provider.id && (
                    <Check className="w-3 h-3 text-white" />
                  )}
                </div>
              </div>

              {/* API Key Input */}
              <div className="relative">
                <input
                  type={showKeys[provider.id] ? 'text' : 'password'}
                  placeholder={provider.placeholder}
                  value={apiKeys[provider.id] || ''}
                  onChange={(e) => handleKeyChange(provider.id, e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="input-field pr-20 text-sm"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleShowKey(provider.id);
                    }}
                    className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showKeys[provider.id] ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTestConnection(provider.id);
                    }}
                    disabled={!apiKeys[provider.id] || testing[provider.id]}
                    className="px-2 py-1 text-xs font-medium rounded-md bg-gray-100 text-gray-600 
                             hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {testing[provider.id] ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      'Test'
                    )}
                  </button>
                </div>
              </div>

              {/* Test Status */}
              {testStatus[provider.id] && (
                <div className={`mt-2 flex items-center gap-1.5 text-xs ${testStatus[provider.id].success ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                  {testStatus[provider.id].success ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    <X className="w-3 h-3" />
                  )}
                  <span>{testStatus[provider.id].message}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Start Button */}
      <button
        onClick={onStartAssessment}
        disabled={!canStart}
        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
      >
        {canStart ? 'Start Assessment' : 'Select a provider and enter API key'}
      </button>
    </div>
  );
};

export default ApiKeyPanel;
