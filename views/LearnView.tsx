import React, { useState, useMemo } from 'react';
import { DANSO_NOTES } from '../constants';
import { Fingering } from '../types';
import DansoFingering from '../components/DansoFingering';
import TonePlayer from '../components/TonePlayer';
import { Wind, AlertCircle } from 'lucide-react';

const LearnView: React.FC = () => {
  // Default to 'Tae' fingering (all closed)
  const [currentFingering, setCurrentFingering] = useState<Fingering>({
    back: true, hole1: true, hole2: true, hole3: true, hole4: false
  });
  const [playTrigger, setPlayTrigger] = useState(0);

  // Find the note that matches the current fingering
  const matchedNote = useMemo(() => {
    return DANSO_NOTES.find(note => 
      note.fingering.back === currentFingering.back &&
      note.fingering.hole1 === currentFingering.hole1 &&
      note.fingering.hole2 === currentFingering.hole2 &&
      note.fingering.hole3 === currentFingering.hole3 &&
      note.fingering.hole4 === currentFingering.hole4
    );
  }, [currentFingering]);

  const toggleHole = (hole: keyof Fingering) => {
    setCurrentFingering(prev => ({
      ...prev,
      [hole]: !prev[hole]
    }));
  };

  const handlePlay = () => {
    if (matchedNote) {
      setPlayTrigger(prev => prev + 1);
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start justify-center max-w-5xl mx-auto py-8">
      
      {/* Left: Interactive Danso */}
      <div className="w-full md:w-1/2 flex flex-col items-center">
        <div className="bg-gradient-to-b from-k-paper to-stone-200 border-4 border-stone-300 rounded-3xl p-8 shadow-2xl relative">
             <div className="absolute top-4 left-0 w-full text-center text-gray-400 text-sm font-bold animate-pulse">
                👇 구멍을 눌러보세요!
             </div>
            <DansoFingering 
                fingering={currentFingering} 
                size="lg" 
                interactive={true}
                onChange={toggleHole}
            />
        </div>
        
        <button
            onClick={handlePlay}
            disabled={!matchedNote}
            className={`
                mt-8 px-10 py-5 rounded-full font-bold text-xl flex items-center gap-3 shadow-lg transition-all transform
                ${matchedNote 
                    ? 'bg-k-green text-white hover:bg-green-600 hover:-translate-y-1 hover:shadow-xl' 
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }
            `}
        >
            <Wind size={28} />
            {matchedNote ? '소리 듣기' : '알 수 없는 음'}
        </button>
      </div>

      {/* Right: Result Display */}
      <div className="w-full md:w-1/2 min-h-[400px]">
        {matchedNote ? (
            <div className="bg-white rounded-3xl p-8 shadow-xl border-4 border-k-beige h-full flex flex-col justify-center text-center animate-fade-in relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-4 bg-k-green"></div>
                
                <h3 className="text-xl text-gray-500 font-display mb-4">현재 율명</h3>
                <div className="flex flex-col items-center justify-center gap-2 mb-8">
                    <span className="text-9xl font-serif text-gray-800 leading-none drop-shadow-sm p-4 bg-stone-50 rounded-2xl border border-stone-100">
                        {matchedNote.hanja}
                    </span>
                    <span className="text-6xl font-display text-k-red mt-4">
                        {matchedNote.hangul}
                    </span>
                </div>
                
                <div className="bg-stone-50 rounded-xl p-6 border border-stone-100 mx-auto max-w-sm">
                    <p className="text-gray-600 leading-relaxed text-lg break-keep">
                        {matchedNote.description}
                    </p>
                </div>
            </div>
        ) : (
            <div className="bg-white/50 rounded-3xl p-8 border-4 border-dashed border-gray-300 h-full flex flex-col items-center justify-center text-center text-gray-400">
                <AlertCircle size={64} className="mb-4 opacity-50" />
                <p className="text-2xl font-display mb-2">일치하는 율명이 없어요</p>
                <p className="text-lg text-gray-500 break-keep">
                    단소의 운지법을 확인하며<br/>구멍을 다시 막아보세요.
                </p>
            </div>
        )}
      </div>

      {/* Audio Engine */}
      <TonePlayer 
        playTrigger={playTrigger} 
        frequency={matchedNote ? matchedNote.pitchHz : 0} 
      />
    </div>
  );
};

export default LearnView;