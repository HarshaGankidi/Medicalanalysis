import React, { useState } from 'react';
import { SymptomInput } from './SymptomInput';
import { AnalysisResults } from './AnalysisResults';
import { LoadingAnalysis } from './LoadingAnalysis';

export type Symptom = {
  id: string;
  name: string;
  severity: 'mild' | 'moderate' | 'severe';
  duration: string;
  category: string;
};

export type AnalysisResult = {
  diseases: Array<{
    name: string;
    probability: number;
    description: string;
    severity: 'low' | 'medium' | 'high';
  }>;
  recommendations: Array<{
    medicine: string;
    type: 'OTC' | 'Prescription';
    dosage: string;
    purpose: string;
    warnings: string[];
    confidence: number;
  }>;
  explanation: string;
  nextSteps: string[];
};

export function SymptomChecker() {
  const [currentStep, setCurrentStep] = useState<'input' | 'analyzing' | 'results'>('input');
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [results, setResults] = useState<AnalysisResult | null>(null);

  const handleSymptomsSubmit = (submittedSymptoms: Symptom[]) => {
    setSymptoms(submittedSymptoms);
    setCurrentStep('analyzing');
    
    // Simulate AI analysis
    setTimeout(() => {
      const mockResults: AnalysisResult = {
        diseases: [
          {
            name: 'Common Cold',
            probability: 78,
            description: 'A viral infection of the upper respiratory tract',
            severity: 'low'
          },
          {
            name: 'Seasonal Allergies',
            probability: 65,
            description: 'Allergic reaction to environmental allergens',
            severity: 'low'
          },
          {
            name: 'Viral Flu',
            probability: 45,
            description: 'Influenza virus infection affecting respiratory system',
            severity: 'medium'
          }
        ],
        recommendations: [
          {
            medicine: 'Acetaminophen (Tylenol)',
            type: 'OTC',
            dosage: '500mg every 4-6 hours',
            purpose: 'Reduce fever and relieve pain',
            warnings: ['Do not exceed 3000mg per day', 'Avoid alcohol'],
            confidence: 92
          },
          {
            medicine: 'Pseudoephedrine (Sudafed)',
            type: 'OTC',
            dosage: '30mg every 4-6 hours',
            purpose: 'Nasal congestion relief',
            warnings: ['May cause increased heart rate', 'Avoid before bedtime'],
            confidence: 85
          },
          {
            medicine: 'Dextromethorphan (Robitussin DM)',
            type: 'OTC',
            dosage: '15mg every 4 hours',
            purpose: 'Suppress cough',
            warnings: ['Do not use with alcohol', 'May cause drowsiness'],
            confidence: 78
          }
        ],
        explanation: 'Based on your symptoms of runny nose, congestion, and mild headache, the AI model identifies patterns consistent with viral upper respiratory infections. The temporal relationship of your symptoms (starting with congestion, followed by runny nose) suggests a common cold rather than allergies.',
        nextSteps: [
          'Monitor symptoms for 7-10 days',
          'Stay hydrated and get plenty of rest',
          'Consult a doctor if symptoms worsen or persist beyond 10 days',
          'Seek immediate care if experiencing high fever (>101.3°F), difficulty breathing, or severe headache'
        ]
      };
      
      setResults(mockResults);
      setCurrentStep('results');
    }, 3000);
  };

  const handleReset = () => {
    setCurrentStep('input');
    setSymptoms([]);
    setResults(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {currentStep === 'input' && (
        <SymptomInput onSubmit={handleSymptomsSubmit} />
      )}
      
      {currentStep === 'analyzing' && (
        <LoadingAnalysis symptoms={symptoms} />
      )}
      
      {currentStep === 'results' && results && (
        <AnalysisResults 
          results={results} 
          symptoms={symptoms}
          onReset={handleReset}
        />
      )}
    </div>
  );
}