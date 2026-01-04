import React from 'react';
import { Loader2, CheckCircle, XCircle, Clock, Brain } from 'lucide-react';
import { COGNITIVE_SECTORS, getSectorById } from '../../data/questions.js';

const AssessmentDashboard = ({
  isRunning,
  progress,
  currentQuestion,
  currentResult,
  sectorProgress
}) => {
  const progressPercentage = progress?.percentage || 0;

  return (
    <div className="card p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-10 h-10 bg-gray-100 
                        flex items-center justify-center ${isRunning ? 'animate-pulse' : ''}`}>
          <Brain className="w-5 h-5 text-primary-600" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Assessment Progress</h2>
          <p className="text-sm text-gray-500">
            {isRunning ? 'Evaluating cognitive abilities...' : 'Ready to start assessment'}
          </p>
        </div>
      </div>

      {/* Overall Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Overall Progress</span>
          <span className="text-sm text-gray-500">
            {progress?.completed || 0} / {progress?.total || 40} questions
          </span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <div className="text-right mt-1">
          <span className="text-xs text-gray-500">{progressPercentage}%</span>
        </div>
      </div>

      {/* Sector Progress Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {COGNITIVE_SECTORS.map(sector => {
          const sectorData = sectorProgress?.[sector.id] || { completed: 0, total: 5, score: null };
          const isComplete = sectorData.completed === sectorData.total;
          const isActive = currentQuestion?.sector === sector.id;

          return (
            <div
              key={sector.id}
              className={`p-3 rounded-xl border-2 transition-all duration-200 ${isActive
                ? 'border-primary-400 bg-primary-50'
                : isComplete
                  ? 'border-emerald-200 bg-emerald-50'
                  : 'border-gray-100 bg-gray-50'
                }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg">{sector.icon}</span>
                {isComplete ? (
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                ) : isActive ? (
                  <Loader2 className="w-4 h-4 text-primary-500 animate-spin" />
                ) : (
                  <Clock className="w-4 h-4 text-gray-300" />
                )}
              </div>
              <h4 className="text-xs font-medium text-gray-700 truncate">{sector.name}</h4>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-gray-400">
                  {sectorData.completed}/{sectorData.total}
                </span>
                {sectorData.score !== null && (
                  <span className={`text-xs font-semibold ${sectorData.score >= 70 ? 'text-emerald-600' :
                    sectorData.score >= 50 ? 'text-amber-600' : 'text-red-600'
                    }`}>
                    {sectorData.score}%
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Current Question Display */}
      {currentQuestion && isRunning && (
        <div className="bg-gray-50 p-4 border border-gray-200">
          <div className="flex items-start gap-3 mb-3">
            <span className="text-2xl">{getSectorById(currentQuestion.sector)?.icon}</span>
            <div>
              <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-700 mb-2">
                {getSectorById(currentQuestion.sector)?.name}
              </span>
              <p className="text-sm text-gray-700 leading-relaxed">{currentQuestion.question}</p>
            </div>
          </div>

          {currentResult && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-500">AI Response</span>
                {currentResult.score !== null && (
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${currentResult.score >= 70 ? 'bg-emerald-100 text-emerald-700' :
                    currentResult.score >= 50 ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                    Score: {currentResult.score}%
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-600 line-clamp-3">{currentResult.response}</p>
            </div>
          )}
        </div>
      )}

      {/* Not Running State */}
      {!isRunning && !progress?.completed && (
        <div className="text-center py-8 text-gray-400">
          <Brain className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p className="text-sm">Configure your API key and start the assessment</p>
        </div>
      )}
    </div>
  );
};

export default AssessmentDashboard;
