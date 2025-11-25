import React, { useState, useEffect } from 'react';
import { DANSO_NOTES } from '../constants';
import { Note } from '../types';
import DansoFingering from '../components/DansoFingering';
import { CheckCircle, XCircle, RefreshCw, Trophy } from 'lucide-react';

const QuizView: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState<Note | null>(null);
  const [options, setOptions] = useState<Note[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const generateQuestion = () => {
    const randomNote = DANSO_NOTES[Math.floor(Math.random() * DANSO_NOTES.length)];
    setCurrentQuestion(randomNote);
    
    // Generate 3 options including the correct one
    let tempOptions = [randomNote];
    while (tempOptions.length < 3) {
        const r = DANSO_NOTES[Math.floor(Math.random() * DANSO_NOTES.length)];
        if (!tempOptions.find(o => o.id === r.id)) {
            tempOptions.push(r);
        }
    }
    // Shuffle options
    setOptions(tempOptions.sort(() => Math.random() - 0.5));
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  const handleAnswer = (noteId: string) => {
    if (selectedAnswer) return; // Prevent double clicking
    setSelectedAnswer(noteId);
    
    if (noteId === currentQuestion?.id) {
        setIsCorrect(true);
        setScore(s => s + 10);
    } else {
        setIsCorrect(false);
    }
  };

  if (!currentQuestion) return <div>준비 중...</div>;

  return (
    <div className="max-w-3xl mx-auto flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-8 bg-white p-4 rounded-2xl shadow-sm">
        <h2 className="text-2xl font-display text-gray-700 flex items-center gap-2">
            <Trophy className="text-k-yellow" />
            퀴즈 시간!
        </h2>
        <span className="text-xl font-bold text-k-blue">점수: {score}</span>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-xl border-b-8 border-k-beige w-full text-center relative">
        <h3 className="text-2xl text-gray-600 font-display mb-6">다음 운지법에 해당하는 율명은?</h3>
        
        <div className="bg-k-paper inline-block p-8 rounded-2xl border-2 border-dashed border-gray-300 mb-8 shadow-inner">
            <DansoFingering fingering={currentQuestion.fingering} size="md" />
        </div>

        <div className="grid grid-cols-3 gap-4">
            {options.map((option) => (
                <button
                    key={option.id}
                    onClick={() => handleAnswer(option.id)}
                    disabled={!!selectedAnswer}
                    className={`
                        p-6 rounded-xl transition-all transform duration-200 border-b-4
                        flex flex-col items-center gap-2
                        ${selectedAnswer === option.id 
                            ? (option.id === currentQuestion.id ? 'bg-k-green text-white border-green-700' : 'bg-k-red text-white border-red-700')
                            : 'bg-stone-100 hover:bg-white hover:shadow-md border-stone-300 text-gray-700'
                        }
                        ${!selectedAnswer && 'hover:-translate-y-1'}
                    `}
                >
                    <span className="text-4xl font-serif mb-1">{option.hanja}</span>
                    <span className="font-display text-xl">{option.hangul}</span>
                </button>
            ))}
        </div>

        {/* Result Overlay */}
        {selectedAnswer && (
            <div className="mt-8 animate-fade-in p-6 bg-stone-50 rounded-xl border border-stone-200">
                <div className="flex flex-col items-center justify-center gap-3 mb-6">
                    {isCorrect ? (
                        <>
                            <CheckCircle className="text-k-green w-12 h-12" />
                            <span className="text-3xl font-display text-k-green">정답입니다!</span>
                        </>
                    ) : (
                        <>
                            <XCircle className="text-k-red w-12 h-12" />
                            <div className="flex flex-col gap-1">
                                <span className="text-2xl font-display text-k-red">아쉽네요!</span>
                                <span className="text-lg text-gray-600">정답은 <span className="font-bold text-k-red">{currentQuestion.hangul}({currentQuestion.hanja})</span> 입니다.</span>
                            </div>
                        </>
                    )}
                </div>
                <button
                    onClick={generateQuestion}
                    className="bg-k-blue text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-blue-600 transition-colors flex items-center gap-2 mx-auto text-lg"
                >
                    <RefreshCw size={20} />
                    다음 문제
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default QuizView;