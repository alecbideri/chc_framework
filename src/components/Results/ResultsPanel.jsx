import React from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { COGNITIVE_SECTORS, BENCHMARK_SCORES } from '../../data/questions.js';
import { Trophy, TrendingUp, TrendingDown, Minus, Download, RotateCcw } from 'lucide-react';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100">
        <p className="text-sm font-semibold text-gray-900">{payload[0].payload.fullName}</p>
        <div className="mt-2 space-y-1">
          {payload.map((entry, index) => (
            <p key={index} className="text-xs" style={{ color: entry.color }}>
              {entry.name}: {entry.value}%
            </p>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const ResultsPanel = ({ results, onReset }) => {
  if (!results) return null;

  const { overallScore, sectorScores, provider, model, questions, startTime, endTime } = results;

  // Prepare radar chart data
  const radarData = COGNITIVE_SECTORS.map(sector => ({
    sector: sector.id,
    fullName: sector.name,
    icon: sector.icon,
    'Your Model': sectorScores[sector.id] || 0,
    'GPT-4': BENCHMARK_SCORES['GPT-4'].sectors[sector.id] || 0,
    'GPT-5': BENCHMARK_SCORES['GPT-5'].sectors[sector.id] || 0,
  }));

  // Calculate comparison
  const gpt4Score = BENCHMARK_SCORES['GPT-4'].overall;
  const gpt5Score = BENCHMARK_SCORES['GPT-5'].overall;
  const vsGpt4 = overallScore - gpt4Score;
  const vsGpt5 = overallScore - gpt5Score;

  // Get score category
  const getScoreCategory = (score) => {
    if (score >= 80) return { label: 'Excellent', color: 'text-emerald-600', bg: 'bg-emerald-50' };
    if (score >= 60) return { label: 'Good', color: 'text-blue-600', bg: 'bg-blue-50' };
    if (score >= 40) return { label: 'Moderate', color: 'text-amber-600', bg: 'bg-amber-50' };
    return { label: 'Needs Improvement', color: 'text-red-600', bg: 'bg-red-50' };
  };

  const category = getScoreCategory(overallScore);

  // Download results as JSON
  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `agi-assessment-${model}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Overall Score Card */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary-500 flex items-center justify-center shadow-lg shadow-gray-400/25">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Assessment Results</h2>
              <p className="text-sm text-gray-500">{provider} • {model}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleDownload}
              className="btn-secondary flex items-center gap-2 text-sm py-2"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
            <button
              onClick={onReset}
              className="btn-secondary flex items-center gap-2 text-sm py-2"
            >
              <RotateCcw className="w-4 h-4" />
              New Test
            </button>
          </div>
        </div>

        {/* Score Display */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Main Score */}
          <div className="flex-shrink-0 text-center">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="12"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="url(#scoreGradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${(overallScore / 100) * 440} 440`}
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1E1E1E" />
                    <stop offset="100%" stopColor="#404040" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-gray-900">{overallScore}%</span>
                <span className={`text-sm font-medium ${category.color}`}>{category.label}</span>
              </div>
            </div>
            <p className="mt-2 text-sm text-gray-500">AGI Score</p>
          </div>

          {/* Comparison Cards */}
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">vs GPT-4</span>
                {vsGpt4 > 0 ? (
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                ) : vsGpt4 < 0 ? (
                  <TrendingDown className="w-4 h-4 text-red-500" />
                ) : (
                  <Minus className="w-4 h-4 text-gray-400" />
                )}
              </div>
              <div className="flex items-baseline gap-2">
                <span className={`text-2xl font-bold ${vsGpt4 > 0 ? 'text-emerald-600' : vsGpt4 < 0 ? 'text-red-600' : 'text-gray-600'
                  }`}>
                  {vsGpt4 > 0 ? '+' : ''}{vsGpt4}%
                </span>
                <span className="text-sm text-gray-400">(GPT-4: {gpt4Score}%)</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">vs GPT-5</span>
                {vsGpt5 > 0 ? (
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                ) : vsGpt5 < 0 ? (
                  <TrendingDown className="w-4 h-4 text-red-500" />
                ) : (
                  <Minus className="w-4 h-4 text-gray-400" />
                )}
              </div>
              <div className="flex items-baseline gap-2">
                <span className={`text-2xl font-bold ${vsGpt5 > 0 ? 'text-emerald-600' : vsGpt5 < 0 ? 'text-red-600' : 'text-gray-600'
                  }`}>
                  {vsGpt5 > 0 ? '+' : ''}{vsGpt5}%
                </span>
                <span className="text-sm text-gray-400">(GPT-5: {gpt5Score}%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Note about text-based assessment */}
        <div className="mt-6 p-3 rounded-lg bg-blue-50 border border-blue-100">
          <p className="text-xs text-blue-700">
            <strong>Note:</strong> This is a text-based assessment covering 8 cognitive sectors.
            Visual Processing (Gv) and Auditory Processing (Ga) are excluded.
            Scores are weighted equally at 12.5% per sector.
          </p>
        </div>
      </div>

      {/* Radar Chart */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Cognitive Profile Comparison</h3>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
              <PolarGrid stroke="#E5E7EB" />
              <PolarAngleAxis
                dataKey="sector"
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={{ fill: '#9CA3AF', fontSize: 10 }}
              />
              <Radar
                name="Your Model"
                dataKey="Your Model"
                stroke="#1E1E1E"
                fill="#1E1E1E"
                fillOpacity={0.3}
                strokeWidth={2}
              />
              <Radar
                name="GPT-4"
                dataKey="GPT-4"
                stroke="#F59E0B"
                fill="#F59E0B"
                fillOpacity={0.1}
                strokeWidth={2}
                strokeDasharray="5 5"
              />
              <Radar
                name="GPT-5"
                dataKey="GPT-5"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.1}
                strokeWidth={2}
                strokeDasharray="3 3"
              />
              <Legend />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sector Breakdown */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Sector Breakdown</h3>
        <div className="space-y-3">
          {COGNITIVE_SECTORS.map(sector => {
            const score = sectorScores[sector.id] || 0;
            const gpt4 = BENCHMARK_SCORES['GPT-4'].sectors[sector.id];
            const gpt5 = BENCHMARK_SCORES['GPT-5'].sectors[sector.id];

            return (
              <div key={sector.id} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{sector.icon}</span>
                    <div>
                      <h4 className="font-medium text-gray-900">{sector.name}</h4>
                      <p className="text-xs text-gray-500">{sector.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-lg font-bold ${score >= 70 ? 'text-emerald-600' : score >= 50 ? 'text-amber-600' : 'text-red-600'
                      }`}>
                      {score}%
                    </span>
                    <div className="text-xs text-gray-400">
                      GPT-4: {gpt4}% | GPT-5: {gpt5}%
                    </div>
                  </div>
                </div>
                <div className="h-2 bg-gray-200 overflow-hidden">
                  <div
                    className="h-full bg-primary-500 transition-all duration-500"
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Question Results */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Detailed Responses</h3>
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {questions.map((q, index) => (
            <div key={q.questionId} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-500">Q{index + 1}</span>
                  <span className="px-2 py-0.5 rounded-full text-xs bg-primary-100 text-primary-700">
                    {q.sector}
                  </span>
                </div>
                {q.score !== null ? (
                  <span className={`text-sm font-bold ${q.score >= 70 ? 'text-emerald-600' : q.score >= 50 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                    {q.score}%
                  </span>
                ) : (
                  <span className="text-sm text-red-500">Error</span>
                )}
              </div>
              <p className="text-sm text-gray-700 mb-2">{q.question}</p>
              {q.response && (
                <div className="mt-2 p-2 rounded-lg bg-white border border-gray-200">
                  <p className="text-xs text-gray-500 mb-1">AI Response:</p>
                  <p className="text-xs text-gray-600 line-clamp-3">{q.response}</p>
                </div>
              )}
              {q.justification && (
                <div className="mt-2 p-2 rounded-lg bg-blue-50 border border-blue-100">
                  <p className="text-xs text-blue-700">{q.justification}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultsPanel;
