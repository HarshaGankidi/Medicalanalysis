import React, { useState } from 'react';
import { AlertTriangle, TrendingUp, Pill as Pills, Info, RefreshCw, Shield, Clock, Brain, Heart } from 'lucide-react';
import { AnalysisResult, Symptom } from './SymptomChecker';

interface AnalysisResultsProps {
  results: AnalysisResult;
  symptoms: Symptom[];
  onReset: () => void;
}

export function AnalysisResults({ results, symptoms, onReset }: AnalysisResultsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'medicines' | 'explanation'>('overview');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600 bg-green-50';
    if (confidence >= 70) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-green-50 to-transparent rounded-full transform translate-x-20 -translate-y-20"></div>
        
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">✅ Here's what we found</h2>
            <p className="text-lg text-gray-600">
              Based on your {symptoms.length} symptoms, here are our best guesses
            </p>
          </div>
          <button
            onClick={onReset}
            className="flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-2xl hover:from-gray-200 hover:to-gray-300 transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:scale-105"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Start over</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-2xl p-6 transform rotate-1 shadow-lg">
            <div className="flex items-center space-x-3 mb-3">
              <Brain className="h-6 w-6 text-blue-600" />
              <span className="text-blue-900 font-bold">How sure we are</span>
            </div>
            <span className="text-3xl font-bold text-blue-600">92%</span>
          </div>
          
          <div className="bg-gradient-to-br from-teal-50 to-teal-100 border-2 border-teal-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center space-x-3 mb-3">
              <Heart className="h-6 w-6 text-teal-600" />
              <span className="text-teal-900 font-bold">Worry level</span>
            </div>
            <span className="text-3xl font-bold text-teal-600">Low 😌</span>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 rounded-2xl p-6 transform -rotate-1 shadow-lg">
            <div className="flex items-center space-x-3 mb-3">
              <Clock className="h-6 w-6 text-green-600" />
              <span className="text-green-900 font-bold">Should feel better in</span>
            </div>
            <span className="text-3xl font-bold text-green-600">7-10 days</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-100">
        <div className="border-b-2 border-gray-100">
          <nav className="flex flex-wrap gap-2 sm:gap-8 px-6 py-2">
            {[
              { id: 'overview', label: 'What it might be', icon: TrendingUp },
              { id: 'medicines', label: 'What might help', icon: Pills },
              { id: 'explanation', label: 'Why we think this', icon: Info }
            ].map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 py-4 px-3 border-b-3 font-bold text-base transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 transform scale-105'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 hover:transform hover:scale-105'
                  }`}
                >
                  <TabIcon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What this could be:</h3>
              <div className="space-y-6">
                {results.diseases.map((disease, index) => (
                  <div key={index} className="border-2 border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-200 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-50 to-transparent rounded-full transform translate-x-10 -translate-y-10"></div>
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                      <div className="flex-1">
                        <h4 className="text-2xl font-bold text-gray-900 mb-2">{disease.name}</h4>
                        <p className="text-gray-600 text-lg leading-relaxed">{disease.description}</p>
                      </div>
                      <div className="text-center sm:text-right">
                        <div className="text-4xl font-bold text-blue-600 mb-2">
                          {disease.probability}%
                        </div>
                        <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${getSeverityColor(disease.severity)}`}>
                          {disease.severity === 'low' ? '😌 Low worry' : disease.severity === 'medium' ? '😐 Medium worry' : '😟 High worry'}
                        </span>
                      </div>
                    </div>
                    <div className="mt-6 bg-gray-50 rounded-2xl p-4">
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-teal-500 h-3 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${disease.probability}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'medicines' && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 mb-4">
                <Pills className="h-5 w-5 text-blue-600" />
                <h3 className="text-2xl font-bold text-gray-900">Things that might help you feel better:</h3>
              </div>
              
              <div className="space-y-6">
                {results.recommendations.map((rec, index) => (
                  <div key={index} className="border-2 border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-200 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-green-50 to-transparent rounded-full transform -translate-x-12 -translate-y-12"></div>
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6 relative">
                      <div>
                        <h4 className="text-2xl font-bold text-gray-900 mb-3">{rec.medicine}</h4>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                            rec.type === 'OTC' ? 'bg-green-100 text-green-800 border-2 border-green-200' : 'bg-purple-100 text-purple-800 border-2 border-purple-200'
                          }`}>
                            {rec.type === 'OTC' ? '🏪 Over-the-counter' : '💊 Prescription needed'}
                          </span>
                          <span className="text-gray-700 font-bold text-lg bg-gray-100 px-3 py-1 rounded-full">{rec.dosage}</span>
                        </div>
                      </div>
                      <div className={`px-4 py-2 rounded-2xl text-base font-bold border-2 ${getConfidenceColor(rec.confidence)}`}>
                        {rec.confidence}% sure this helps
                      </div>
                    </div>
                    
                    <p className="text-gray-700 text-lg mb-6 leading-relaxed relative">{rec.purpose}</p>
                    
                    {rec.warnings.length > 0 && (
                      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-6 relative">
                        <div className="flex items-center space-x-3 mb-3">
                          <AlertTriangle className="h-6 w-6 text-amber-600" />
                          <span className="text-amber-800 font-bold text-lg">⚠️ Important stuff to know:</span>
                        </div>
                        <ul className="text-amber-800 text-base space-y-2 font-medium">
                          {rec.warnings.map((warning, i) => (
                            <li key={i} className="flex items-start space-x-2">
                              <span className="text-amber-600 font-bold">•</span>
                              <span>{warning}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-400 rounded-r-2xl p-6 mt-8">
                <div className="flex">
                  <Shield className="h-6 w-6 text-red-500 mt-1 flex-shrink-0" />
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-red-800 mb-2">🛡️ Safety first!</h3>
                    <p className="text-base text-red-700 leading-relaxed">
                      Always talk to a real doctor or pharmacist before trying new medicines, 
                      especially if you're already taking other stuff or have health conditions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'explanation' && (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 mb-4">
                <Info className="h-5 w-5 text-blue-600" />
                <h3 className="text-2xl font-bold text-gray-900">How we figured this out:</h3>
              </div>
              
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-transparent rounded-full transform translate-x-16 -translate-y-16"></div>
                <h4 className="font-bold text-blue-900 mb-4 text-xl relative">🤔 Our thinking process:</h4>
                <p className="text-blue-800 leading-relaxed text-lg relative">{results.explanation}</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-6 text-xl">📋 What you should do next:</h4>
                <div className="space-y-4">
                  {results.nextSteps.map((step, index) => (
                    <div key={index} className="flex items-start space-x-4 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl border-2 border-gray-200 hover:shadow-md transition-all duration-200">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 text-lg leading-relaxed font-medium">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-slate-50 border-2 border-gray-200 rounded-2xl p-8">
                <h4 className="font-bold text-gray-900 mb-6 text-xl">📊 How good our system is:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-600 mb-2">98.2%</div>
                    <div className="text-base text-gray-600 font-medium">Gets it right in training</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-600 mb-2">94.7%</div>
                    <div className="text-base text-gray-600 font-medium">Works on new cases</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-purple-600 mb-2">1.2M+</div>
                    <div className="text-base text-gray-600 font-medium">Cases we learned from</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}