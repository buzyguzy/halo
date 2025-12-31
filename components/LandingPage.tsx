
import React, { useState } from 'react';
import TypingText from './TypingText';

interface LandingPageProps {
  onOpen: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onOpen }) => {
  const [showButton, setShowButton] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 animate-in fade-in duration-1000">

      <div className="flex items-center space-x-4 mb-12">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">Halo,</h1>

        {/* The Pill UI inspired by the attachment */}
        <div className="relative group">
          <div className="flex items-center space-x-3 px-6 py-4 border-2 border-dashed border-[#10b981] rounded-3xl bg-white shadow-sm transition-all duration-300">
            <div className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center">
              <span className="text-gray-400 font-light">+</span>
            </div>
            <div className="text-3xl md:text-5xl font-medium text-[#10b981]">
              <TypingText
                text="Putri."
                speed={150}
                delay={500}
                onComplete={() => setShowButton(true)}
              />
            </div>
          </div>
        </div>
      </div>

      {showButton && (
        <button
          onClick={onOpen}
          className="mt-4 px-8 py-3 bg-black text-white rounded-full font-medium text-lg hover:scale-105 transition-all duration-300 animate-in slide-in-from-bottom-4 fade-in duration-700 shadow-xl"
        >
          Open This Letter ya, Putri.
        </button>
      )}
    </div>
  );
};

export default LandingPage;
