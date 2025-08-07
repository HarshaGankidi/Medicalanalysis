import React, { useState, useEffect } from 'react';
import { Brain, Database, Zap, CheckCircle } from 'lucide-react';
import { Symptom } from './SymptomChecker';

interface LoadingAnalysisProps {
  symptoms: Symptom[];
}

export function LoadingAnalysis({ symptoms }: LoadingAnalysisProps) {
  const [currentStep, setCurrentStep] = useState(0);
  
  const steps = [
    { icon: Database, label: 'Processing symptom data', description: 'Analyzing and categorizing your symptoms' },
    { icon: Brain, label: 'Deep learning analysis', description: 'Running neural network pattern recognition' },
    { icon: Zap, label: 'Generating recommendations', description: 'Matching patterns to medical knowledge base' },
    { icon: CheckCircle, label: 'Finalizing results', description: 'Preparing personalized recommendations' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % steps.length);
    }, 750);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 animate-pulse"></div>
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl mb-6 animate-bounce transform rotate-3">
            <Brain className="h-10 w-10 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">🤔 Thinking about your symptoms...</h2>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            Analyzing your {symptoms.length} symptoms to find the best matches
          </p>
        </div>

        <div className="mb-10">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="w-32 h-32 border-4 border-gradient-to-r from-blue-300 to-teal-300 rounded-full animate-spin border-t-blue-600 border-r-teal-600"></div>
              <div className="absolute inset-4 bg-gradient-to-br from-blue-50 to-teal-50 rounded-full flex items-center justify-center shadow-inner">
                <span className="text-blue-600 font-bold text-xl">🧠</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-5">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;
              
              return (
                <div
                  key={index}
                  className={`flex items-center space-x-5 p-5 rounded-2xl transition-all duration-500 border-2 ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-50 to-teal-50 border-blue-300 shadow-lg transform scale-105' 
                      : isCompleted 
                      ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-300'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className={`p-3 rounded-2xl shadow-md ${
                    isActive 
                      ? 'bg-gradient-to-br from-blue-500 to-teal-500 animate-pulse' 
                      : isCompleted 
                      ? 'bg-gradient-to-br from-green-500 to-emerald-500'
                      : 'bg-gray-400'
                  }`}>
                    <StepIcon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-bold text-lg ${
                      isActive ? 'text-blue-800' : isCompleted ? 'text-green-800' : 'text-gray-600'
                    }`}>
                      {step.label}
                    </h3>
                    <p className={`text-base ${
                      isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
                    }`}>
                      {step.description}
                    </p>
                  </div>
                  {isActive && (
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-3 h-3 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-6">
          <p className="text-blue-800 text-base leading-relaxed">
            <strong>What's happening:</strong> We're comparing your symptoms with thousands of medical patterns to find the most likely matches and helpful recommendations just for you.
          </p>
        </div>
      </div>
    </div>
  );
}