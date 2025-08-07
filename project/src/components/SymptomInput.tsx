import React, { useState } from 'react';
import { Plus, X, Search, Activity } from 'lucide-react';
import { Symptom } from './SymptomChecker';

interface SymptomInputProps {
  onSubmit: (symptoms: Symptom[]) => void;
}

const commonSymptoms = [
  { name: 'Headache', category: 'Neurological' },
  { name: 'Fever', category: 'General' },
  { name: 'Cough', category: 'Respiratory' },
  { name: 'Runny nose', category: 'Respiratory' },
  { name: 'Sore throat', category: 'Respiratory' },
  { name: 'Fatigue', category: 'General' },
  { name: 'Nausea', category: 'Gastrointestinal' },
  { name: 'Muscle aches', category: 'Musculoskeletal' },
  { name: 'Congestion', category: 'Respiratory' },
  { name: 'Dizziness', category: 'Neurological' }
];

export function SymptomInput({ onSubmit }: SymptomInputProps) {
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSymptom, setSelectedSymptom] = useState('');

  const addSymptom = (symptomName: string) => {
    const symptom: Symptom = {
      id: Date.now().toString(),
      name: symptomName,
      severity: 'mild',
      duration: '1-2 days',
      category: commonSymptoms.find(s => s.name === symptomName)?.category || 'General'
    };
    setSymptoms([...symptoms, symptom]);
    setSelectedSymptom('');
    setSearchTerm('');
  };

  const removeSymptom = (id: string) => {
    setSymptoms(symptoms.filter(s => s.id !== id));
  };

  const updateSymptom = (id: string, field: keyof Symptom, value: string) => {
    setSymptoms(symptoms.map(s => 
      s.id === id ? { ...s, [field]: value } : s
    ));
  };

  const filteredSymptoms = commonSymptoms.filter(symptom =>
    symptom.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !symptoms.some(s => s.name === symptom.name)
  );

  const handleSubmit = () => {
    if (symptoms.length > 0) {
      onSubmit(symptoms);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-100 to-teal-100 rounded-3xl mb-6 transform rotate-2 shadow-lg">
          <Activity className="h-10 w-10 text-blue-600" />
        </div>
        <h2 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">How are you feeling?</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Just tell us what's bothering you and we'll help figure out what might be going on
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8 border border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-transparent rounded-full transform translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-teal-50 to-transparent rounded-full transform -translate-x-12 translate-y-12"></div>
        
        <h3 className="text-2xl font-bold text-gray-900 mb-6 relative">What symptoms are you experiencing?</h3>
        
        <div className="relative mb-8">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Type to search symptoms (e.g., headache, fever, cough)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-300 transition-all duration-200 text-lg"
          />
        </div>

        {searchTerm && filteredSymptoms.length > 0 && (
          <div className="mb-8">
            <p className="text-sm font-medium text-gray-600 mb-3">Quick suggestions:</p>
            <div className="flex flex-wrap gap-3">
              {filteredSymptoms.slice(0, 6).map((symptom) => (
                <button
                  key={symptom.name}
                  onClick={() => addSymptom(symptom.name)}
                  className="px-4 py-2 bg-gradient-to-r from-blue-50 to-teal-50 text-blue-700 rounded-full hover:from-blue-100 hover:to-teal-100 transition-all duration-200 text-sm font-medium border border-blue-200 shadow-sm hover:shadow-md transform hover:scale-105"
                >
                  <Plus className="h-4 w-4 inline mr-1" />
                  {symptom.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mb-8">
          <p className="text-sm font-medium text-gray-600 mb-4">Common symptoms:</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {commonSymptoms.slice(0, 10).map((symptom) => (
            <button
              key={symptom.name}
              onClick={() => addSymptom(symptom.name)}
              disabled={symptoms.some(s => s.name === symptom.name)}
              className="p-4 text-sm border-2 border-gray-200 rounded-2xl hover:bg-gradient-to-br hover:from-gray-50 hover:to-blue-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 font-medium hover:border-blue-300 hover:shadow-md transform hover:scale-105 disabled:transform-none"
            >
              {symptom.name}
            </button>
          ))}
          </div>
        </div>

        {symptoms.length > 0 && (
          <div className="space-y-5 mb-8">
            <h4 className="font-bold text-gray-900 text-lg">Your symptoms ({symptoms.length})</h4>
            {symptoms.map((symptom) => (
              <div key={symptom.id} className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-5 border-2 border-gray-200 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-transparent rounded-full transform translate-x-8 -translate-y-8"></div>
                <div className="flex justify-between items-start mb-4 relative">
                  <span className="font-semibold text-gray-900 text-lg">{symptom.name}</span>
                  <button
                    onClick={() => removeSymptom(symptom.id)}
                    className="text-red-500 hover:text-red-700 transition-colors p-1 hover:bg-red-50 rounded-full"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 relative">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      How bad is it?
                    </label>
                    <select
                      value={symptom.severity}
                      onChange={(e) => updateSymptom(symptom.id, 'severity', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-300 transition-all duration-200 font-medium"
                    >
                      <option value="mild">Not too bad (Mild)</option>
                      <option value="moderate">Pretty uncomfortable (Moderate)</option>
                      <option value="severe">Really bothering me (Severe)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      How long have you had this?
                    </label>
                    <select
                      value={symptom.duration}
                      onChange={(e) => updateSymptom(symptom.id, 'duration', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-300 transition-all duration-200 font-medium"
                    >
                      <option value="Less than 1 day">Just started today</option>
                      <option value="1-2 days">A day or two</option>
                      <option value="3-7 days">About a week</option>
                      <option value="1-2 weeks">A couple weeks</option>
                      <option value="More than 2 weeks">Been going on for a while</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={symptoms.length === 0}
          className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-5 px-8 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-teal-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
        >
          {symptoms.length === 0 ? 'Add some symptoms first' : `Let's see what this could be! (${symptoms.length} symptoms)`}
        </button>
      </div>
    </div>
  );
}