import React from 'react';
import { AlertTriangle, Check } from 'lucide-react';

interface DisclaimerProps {
  onAccept: () => void;
}

export function Disclaimer({ onAccept }: DisclaimerProps) {
  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-60 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl border-4 border-orange-200 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400"></div>
        
        <div className="flex items-start space-x-4 mb-6">
          <div className="p-3 bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl transform -rotate-2">
            <AlertTriangle className="w-7 h-7 text-orange-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">⚠️ Important Notice</h2>
            <p className="text-gray-600 font-medium">Please take a moment to read this</p>
          </div>
        </div>
        
        <div className="space-y-4 text-gray-700 mb-8 leading-relaxed">
          <p className="font-semibold text-gray-800 text-lg">This tool is designed to help, not replace medical care:</p>
          
          <ul className="space-y-3 pl-2">
            <li className="flex items-start space-x-3">
              <span className="text-blue-500 font-bold text-lg">•</span>
              <span>Always talk to a real doctor for serious health concerns</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-green-500 font-bold text-lg">•</span>
              <span>This is just for general information and learning</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-purple-500 font-bold text-lg">•</span>
              <span>Call 911 or go to ER for emergencies - don't wait!</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-orange-500 font-bold text-lg">•</span>
              <span>Everyone's different - what works for others might not work for you</span>
            </li>
          </ul>
          
          <div className="bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-400 p-5 mt-6 rounded-r-xl">
            <p className="text-red-800 font-semibold text-base">
              🚨 Having chest pain, trouble breathing, or feel like something's really wrong? Don't use this app - get help NOW!
            </p>
          </div>
        </div>
        
        <button
          onClick={onAccept}
          className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-4 px-6 rounded-2xl font-semibold hover:from-blue-700 hover:to-teal-700 transition-all duration-200 flex items-center justify-center space-x-3 shadow-lg transform hover:scale-105"
        >
          <Check className="h-5 w-5" />
          <span>Got it! Let's continue</span>
        </button>
      </div>
    </div>
  );
}