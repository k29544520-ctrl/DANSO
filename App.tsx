import React, { useState } from 'react';
import { ViewMode } from './types';
import LearnView from './views/LearnView';
import QuizView from './views/QuizView';
import TutorView from './views/TutorView';
import { BookOpen, HelpCircle, MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('learn');

  const renderView = () => {
    switch (currentView) {
      case 'learn':
        return <LearnView />;
      case 'quiz':
        return <QuizView />;
      case 'tutor':
        return <TutorView />;
      default:
        return <LearnView />;
    }
  };

  const NavButton = ({ mode, label, icon: Icon }: { mode: ViewMode; label: string; icon: React.ElementType }) => (
    <button
      onClick={() => setCurrentView(mode)}
      className={`
        flex items-center gap-2 px-6 py-3 rounded-full font-display text-lg transition-all duration-200
        ${currentView === mode 
            ? 'bg-white text-gray-800 shadow-md transform -translate-y-1' 
            : 'bg-transparent text-white/80 hover:bg-white/10 hover:text-white'
        }
      `}
    >
      <Icon size={20} className={currentView === mode ? 'text-k-red' : ''} />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#F5F0E6] flex flex-col font-sans">
      {/* Header / Navigation */}
      <header className="bg-k-red pt-8 pb-16 px-4 shadow-sm relative overflow-hidden">
         {/* Decorative circles */}
         <div className="absolute top-[-20px] left-[-20px] w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
         <div className="absolute bottom-[-20px] right-[-20px] w-60 h-60 bg-yellow-300/20 rounded-full blur-2xl"></div>

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
            <div className="text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-display text-white mb-2 tracking-wide drop-shadow-md">
                    단소 마스터 🎋
                </h1>
                <p className="text-white/90 font-medium">
                    재미있게 배우는 우리 가락, 우리 소리
                </p>
            </div>

            <nav className="flex gap-2 bg-black/10 p-1.5 rounded-full backdrop-blur-sm">
                <NavButton mode="learn" label="배우기" icon={BookOpen} />
                <NavButton mode="quiz" label="퀴즈" icon={HelpCircle} />
                <NavButton mode="tutor" label="질문하기" icon={MessageCircle} />
            </nav>
        </div>
      </header>

      {/* Main Content Content Container - Pulls up over the header */}
      <main className="flex-1 px-4 pb-12 -mt-8 relative z-20">
        <div className="max-w-5xl mx-auto">
            {renderView()}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-400 text-sm">
        <p>© 2024 Danso Master Class. 국립국악원 자료를 참고하여 제작되었습니다.</p>
      </footer>
    </div>
  );
};

export default App;