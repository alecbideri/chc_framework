import React, { useState, useCallback } from 'react';
import Header from './components/Layout/Header.jsx';
import ApiKeyPanel from './components/Config/ApiKeyPanel.jsx';
import AssessmentDashboard from './components/Assessment/AssessmentDashboard.jsx';
import ResultsPanel from './components/Results/ResultsPanel.jsx';
import { COGNITIVE_SECTORS, getTotalQuestions } from './data/questions.js';
import { runFullAssessment } from './services/orchestrator.js';
import { Brain, Zap, Target, BarChart3, AlertCircle, Info } from 'lucide-react';

function App() {
  // State
  const [apiKeys, setApiKeys] = useState({});
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [scoringProvider, setScoringProvider] = useState('gemini');
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [currentResult, setCurrentResult] = useState(null);
  const [sectorProgress, setSectorProgress] = useState({});
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [showInfo, setShowInfo] = useState(true);

  // Handle progress updates
  const handleProgress = useCallback((progressData) => {
    setProgress(progressData);
    setCurrentQuestion(progressData.currentQuestion);
    setCurrentResult(progressData.currentResult);

    // Update sector progress
    setSectorProgress(prev => {
      const sector = progressData.currentQuestion.sector;
      const sectorQuestions = prev[sector] || { completed: 0, total: 5, scores: [] };

      return {
        ...prev,
        [sector]: {
          ...sectorQuestions,
          completed: sectorQuestions.completed + 1,
          scores: [...sectorQuestions.scores, progressData.currentResult?.score],
          score: progressData.currentResult?.score !== null
            ? Math.round([...sectorQuestions.scores, progressData.currentResult.score]
              .filter(s => s !== null)
              .reduce((a, b) => a + b, 0) /
              ([...sectorQuestions.scores, progressData.currentResult.score].filter(s => s !== null).length || 1))
            : sectorQuestions.score
        }
      };
    });
  }, []);

  // Start assessment
  const handleStartAssessment = async () => {
    if (!selectedProvider || !apiKeys[selectedProvider]) {
      setError('Please select a provider and enter an API key');
      return;
    }

    // Check if scoring provider has a key (use same key for scoring if not separately configured)
    const scoringKey = apiKeys[scoringProvider] || apiKeys[selectedProvider];
    const actualScoringProvider = apiKeys[scoringProvider] ? scoringProvider : selectedProvider;

    setIsRunning(true);
    setError(null);
    setResults(null);
    setProgress({ completed: 0, total: getTotalQuestions(), percentage: 0 });
    setSectorProgress({});

    try {
      const assessmentResults = await runFullAssessment(
        selectedProvider,
        apiKeys[selectedProvider],
        actualScoringProvider,
        scoringKey,
        handleProgress
      );

      setResults(assessmentResults);
    } catch (err) {
      console.error('Assessment error:', err);
      setError(err.message);
    } finally {
      setIsRunning(false);
    }
  };

  // Reset for new assessment
  const handleReset = () => {
    setResults(null);
    setProgress(null);
    setCurrentQuestion(null);
    setCurrentResult(null);
    setSectorProgress({});
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        {!results && !isRunning && (
          <div className="text-center mb-10 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
              <Brain className="w-4 h-4" />
              CHC Theory Framework
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              AGI Assessment Framework
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
              Evaluate AI models using the rigorous cognitive framework from
              <a
                href="https://arxiv.org/abs/2510.18212"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700 font-medium mx-1"
              >
                "A Definition of AGI"
              </a>
              by Dan Hendrycks et al.
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-8">
              <div className="card p-4 text-left">
                <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center mb-3">
                  <Target className="w-5 h-5 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">8 Cognitive Sectors</h3>
                <p className="text-sm text-gray-500">Text-based evaluation across major cognitive domains</p>
              </div>
              <div className="card p-4 text-left">
                <div className="w-10 h-10 rounded-lg bg-secondary-100 flex items-center justify-center mb-3">
                  <Zap className="w-5 h-5 text-secondary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">4 AI Providers</h3>
                <p className="text-sm text-gray-500">DeepSeek, Gemini, Claude, and Mistral support</p>
              </div>
              <div className="card p-4 text-left">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center mb-3">
                  <BarChart3 className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Benchmark Comparison</h3>
                <p className="text-sm text-gray-500">Compare results with GPT-4 (27%) and GPT-5 (57%)</p>
              </div>
            </div>
          </div>
        )}

        {/* Info Banner */}
        {showInfo && !results && (
          <div className="card p-4 mb-6 flex items-start gap-3 bg-blue-50 border-blue-100">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-blue-900 mb-1">Text-Based Assessment</h4>
              <p className="text-sm text-blue-700">
                This assessment covers 8 text-based cognitive sectors (excluding Visual Processing and
                Auditory Processing). Each sector is weighted equally at 12.5%. The scoring uses AI-based
                evaluation with hybrid manual override capability.
              </p>
            </div>
            <button
              onClick={() => setShowInfo(false)}
              className="text-blue-400 hover:text-blue-600"
            >
              ×
            </button>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="card p-4 mb-6 flex items-start gap-3 bg-red-50 border-red-100">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-medium text-red-900">Error</h4>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* Main Content */}
        {results ? (
          <ResultsPanel results={results} onReset={handleReset} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column: Configuration */}
            <div className="space-y-6">
              <ApiKeyPanel
                apiKeys={apiKeys}
                setApiKeys={setApiKeys}
                selectedProvider={selectedProvider}
                setSelectedProvider={setSelectedProvider}
                onStartAssessment={handleStartAssessment}
              />

              {/* Scoring Provider Selection */}
              <div className="card p-4">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Scoring Provider (Optional)</h3>
                <p className="text-xs text-gray-500 mb-3">
                  Choose which AI evaluates the responses. Defaults to the same provider if not specified.
                </p>
                <select
                  value={scoringProvider}
                  onChange={(e) => setScoringProvider(e.target.value)}
                  className="input-field text-sm"
                >
                  <option value="deepseek">DeepSeek</option>
                  <option value="gemini">Google Gemini (Recommended - Free tier)</option>
                  <option value="claude">Anthropic Claude</option>
                  <option value="mistral">Mistral AI</option>
                </select>
              </div>
            </div>

            {/* Right Column: Progress */}
            <div>
              <AssessmentDashboard
                isRunning={isRunning}
                progress={progress}
                currentQuestion={currentQuestion}
                currentResult={currentResult}
                sectorProgress={sectorProgress}
              />
            </div>
          </div>
        )}

        {/* Cognitive Sectors Overview */}
        {!results && !isRunning && (
          <div className="mt-10">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 text-center">
              Cognitive Sectors Evaluated
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {COGNITIVE_SECTORS.map(sector => (
                <div key={sector.id} className="card p-4 text-center hover:shadow-lg transition-shadow">
                  <span className="text-3xl mb-2 block">{sector.icon}</span>
                  <h3 className="font-medium text-gray-900 text-sm mb-1">{sector.name}</h3>
                  <p className="text-xs text-gray-500">{sector.weight}% weight</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-500">
            Based on the paper{' '}
            <a
              href="https://arxiv.org/abs/2510.18212"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700"
            >
              "A Definition of AGI"
            </a>
            {' '}by Dan Hendrycks et al.
          </p>
          <p className="text-xs text-gray-400 mt-2">
            AGI Score: 0-100% where 100% represents the cognitive versatility of a well-educated adult
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
