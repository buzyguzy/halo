
import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import LetterPage from './components/LetterPage';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [playMusic, setPlayMusic] = useState(false);

  const handleOpen = () => {
    setPlayMusic(true);
    setIsOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {playMusic && (
        <iframe
          width="0"
          height="0"
          src="https://www.youtube.com/embed/4Ew8VRtm5Z4?autoplay=1&loop=1&playlist=4Ew8VRtm5Z4"
          title="Background Music"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="fixed bottom-0 left-0 w-0 h-0 opacity-0 pointer-events-none"
        />
      )}

      {!isOpen ? (
        <LandingPage onOpen={handleOpen} />
      ) : (
        <LetterPage />
      )}
    </div>
  );
};

export default App;
