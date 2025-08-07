import React, { useState } from 'react';
import { SymptomChecker } from './components/SymptomChecker';
import { Header } from './components/Header';
import { Disclaimer } from './components/Disclaimer';

function App() {
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-transparent rounded-full transform -translate-x-48 -translate-y-48 opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-teal-100 to-transparent rounded-full transform translate-x-40 translate-y-40 opacity-50"></div>
      <div className="relative z-10">
      <Header />
      
      {showDisclaimer && (
        <Disclaimer onAccept={() => setShowDisclaimer(false)} />
      )}
      
      {!showDisclaimer && <SymptomChecker />}
      </div>
    </div>
  );
}

export default App;