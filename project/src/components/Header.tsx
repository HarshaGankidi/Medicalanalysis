import React from 'react';
import { Heart, Users, Award } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-gradient-to-r from-slate-50 to-blue-50 border-b-2 border-blue-100">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center transform rotate-3 shadow-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Your Assistant</h1>
              <p className="text-sm text-gray-600 font-medium">Helping you understand your health better</p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-200">
              <Users className="h-4 w-4 text-emerald-600" />
              <span className="text-gray-700 font-medium">Trusted by 50k+ users</span>
            </div>
            <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-200">
              <Award className="h-4 w-4 text-amber-600" />
              <span className="text-gray-700 font-medium">Medical grade accuracy</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}