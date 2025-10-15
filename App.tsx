import React, { useState, useCallback, useRef, useEffect, ChangeEvent } from 'react';
import { ALL_QUESTIONS } from './data/questions';
import { GameMode, Question, QuestionType, Team, Difficulty } from './types';

// --- HELPER FUNCTIONS ---
function shuffle<T,>(array: T[]): T[] {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}

const generateQuestionPool = (numQuestions: number, difficulties: Difficulty[]): Question[] => {
  const filteredQuestions = ALL_QUESTIONS.filter(q => difficulties.includes(q.difficulty));
  return shuffle([...filteredQuestions])
    .slice(0, numQuestions)
    .map(q => {
      if (q.type === QuestionType.MCQ && typeof q.ans === 'number' && q.options && q.ans < q.options.length) {
        const correctAnswer = q.options[q.ans];
        const shuffledOptions = shuffle([...q.options]);
        const newCorrectAnswerIndex = shuffledOptions.indexOf(correctAnswer);
        return {
          ...q,
          options: shuffledOptions,
          ans: newCorrectAnswerIndex,
        };
      }
      return q;
    });
};


const POINTS_CORRECT = 10;
const POINTS_WRONG = -5;
const QUESTION_DURATION = 60; // seconds

// --- ICON COMPONENTS ---
const CrownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z"></path>
    </svg>
);

const CopticCrossIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11 2v9H2v2h9v9h2v-9h9v-2h-9V2h-2z"></path>
    </svg>
);


// --- UI COMPONENTS (Defined outside App to prevent re-creation on re-renders) ---

interface StartScreenProps {
  onStartGame: (settings: {
    mode: GameMode;
    numQuestions: number;
    teamNames: string[];
    difficulties: Difficulty[];
  }) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStartGame }) => {
  const [mode, setMode] = useState<GameMode>(GameMode.Quiz);
  const [numQuestions, setNumQuestions] = useState(80);
  const [numTeams, setNumTeams] = useState(2);
  const [teamNames, setTeamNames] = useState(['مارمرقس', 'الأنبا أنطونيوس', 'العذراء مريم', 'الملاك ميخائيل']);
  const [selectedDifficulties, setSelectedDifficulties] = useState<Difficulty[]>([Difficulty.Easy, Difficulty.Medium, Difficulty.Hard]);

  const handleTeamNameChange = (index: number, newName: string) => {
    const newTeamNames = [...teamNames];
    newTeamNames[index] = newName;
    setTeamNames(newTeamNames);
  };

  const handleStart = () => {
    onStartGame({ mode, numQuestions, teamNames: teamNames.slice(0, numTeams), difficulties: selectedDifficulties });
  };
  
  const getModeButtonClass = (buttonMode: GameMode) => 
    `px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer transition ${
      mode === buttonMode ? 'bg-[var(--soft)] border-[var(--accent)]' : 'hover:bg-gray-50'
    }`;

  const difficultyMap: { [key in Difficulty]: string } = {
    [Difficulty.Easy]: 'سهل',
    [Difficulty.Medium]: 'متوسط',
    [Difficulty.Hard]: 'صعب',
  };

  const handleDifficultyToggle = (difficulty: Difficulty) => {
    setSelectedDifficulties(prev => {
      const isSelected = prev.includes(difficulty);
      if (isSelected) {
        if (prev.length === 1) return prev; // Prevent deselecting all
        return prev.filter(d => d !== difficulty);
      } else {
        return [...prev, difficulty];
      }
    });
  };

  const availableQuestionsCount = ALL_QUESTIONS.filter(q => selectedDifficulties.includes(q.difficulty)).length;

  return (
    <section className="bg-[var(--card)] rounded-[10px] p-5 shadow-lg text-center anim-zoom">
      <div className="flex justify-center items-center text-[var(--accent)]">
        <CrownIcon className="w-10 h-10" />
      </div>
      <h2 className="text-[var(--accent)] m-1 text-2xl font-bold">مسابقة مدارس الأحد</h2>
      <p className="text-sm text-[#6b5b4a]">اختار الوضع وعدد الأسئلة وبعدين اضغط ابدأ — الإجابة تظهر بعد اختيارك</p>

      <div className="flex gap-2 justify-center my-4 flex-wrap">
        <select value={numQuestions} onChange={(e) => setNumQuestions(Number(e.target.value))} className="px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer">
          <option value="15">15 سؤال</option>
          <option value="25">25 سؤال</option>
          <option value="50">50 سؤال</option>
          <option value="60">60 سؤال</option>
          <option value="70">70 سؤال</option>
          <option value="80">80 سؤال</option>
        </select>
      </div>

      <div className="my-4">
        <label className="text-sm text-[#6b5b4a] block text-center mb-2">مستوى الصعوبة:</label>
        <div className="flex gap-2 justify-center">
          {Object.values(Difficulty).map(diff => (
            <button 
              key={diff}
              onClick={() => handleDifficultyToggle(diff)}
              className={`px-4 py-2 rounded-lg border w-24 transition-all text-base font-bold ${selectedDifficulties.includes(diff) ? 'bg-[var(--soft)] border-[var(--accent)] text-[var(--accent)] scale-105 shadow-inner' : 'bg-white hover:bg-gray-50 border-[rgba(90,79,63,0.08)]'}`}
            >
              {difficultyMap[diff]}
            </button>
          ))}
        </div>
        <p className="text-xs text-[#6b5b4a] mt-2">
            {availableQuestionsCount} سؤال متاح بهذا الاختيار
        </p>
      </div>

      <div className="my-4">
        <label className="text-sm text-[#6b5b4a] block text-center mb-2">عدد الفرق:</label>
        <div className="flex gap-2 justify-center">
          {[2, 3, 4].map(num => (
            <button 
              key={num}
              onClick={() => setNumTeams(num)}
              className={`px-4 py-2 rounded-lg border w-24 transition-all text-base font-bold ${numTeams === num ? 'bg-[var(--soft)] border-[var(--accent)] text-[var(--accent)] scale-105 shadow-inner' : 'bg-white hover:bg-gray-50 border-[rgba(90,79,63,0.08)]'}`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
        {Array.from({ length: numTeams }).map((_, index) => (
          <div key={index}>
            <label className="text-sm text-[#6b5b4a] block text-right mb-1">اسم فريق {index + 1}:</label>
            <input 
              type="text" 
              value={teamNames[index] || ''} 
              onChange={(e) => handleTeamNameChange(index, e.target.value)} 
              className="w-full p-2 rounded-lg border border-[rgba(90,79,63,0.08)]"
            />
          </div>
        ))}
      </div>

      <div className="mt-4">
        <button onClick={handleStart} className="block w-full p-3 rounded-[10px] border-none bg-gradient-to-l from-[var(--accent)] to-[#e19e2b] text-white font-extrabold cursor-pointer text-lg hover:opacity-90 transition">ابدأ المسابقة</button>
      </div>
    </section>
  );
};

interface ConfirmationDialogProps {
  onConfirm: () => void;
  onCancel: () => void;
}
const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({ onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 anim-zoom">
      <div className="bg-white p-8 rounded-xl shadow-2xl text-center w-11/12 max-w-sm">
        <p className="text-xl font-bold mb-6 text-[var(--muted)]">هل أنت متأكد من إجابتك؟</p>
        <div className="flex justify-center gap-4">
          <button onClick={onConfirm} className="px-8 py-3 bg-[var(--success)] text-white rounded-lg font-bold hover:opacity-90 transition">نعم</button>
          <button onClick={onCancel} className="px-8 py-3 bg-[var(--danger)] text-white rounded-lg font-bold hover:opacity-90 transition">لا</button>
        </div>
      </div>
    </div>
  );
};

interface GameScreenProps {
  question: Question;
  qIndex: number;
  qTotal: number;
  teams: Team[];
  mode: GameMode;
  currentTeamName: string;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
  onPrev: () => void;
  onFinish: () => void;
  onTogglePoints: () => void;
  onToggleDeduct: () => void;
  onResetScore: () => void;
  onShuffleQuestions: () => void;
  pointsOn: boolean;
  deductOn: boolean;
}

const GameScreen: React.FC<GameScreenProps> = ({ question, qIndex, qTotal, teams, mode, currentTeamName, onAnswer, onNext, onPrev, onFinish, onTogglePoints, onToggleDeduct, onResetScore, onShuffleQuestions, pointsOn, deductOn }) => {
  const [answered, setAnswered] = useState<number | null>(null);
  const [openRevealed, setOpenRevealed] = useState(false);
  const [openInput, setOpenInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(QUESTION_DURATION);
  const [confirmationState, setConfirmationState] = useState<{ isOpen: boolean, selectedOptionIndex: number | null }>({ isOpen: false, selectedOptionIndex: null });
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  }, []);

  const handleTimeout = useCallback(() => {
    if (answered === null && !openRevealed) {
      if (question.type === QuestionType.MCQ) {
        setAnswered(-1); // Special value for timeout
      } else {
        setOpenRevealed(true);
      }
      onAnswer(false); // Considered incorrect
    }
  }, [answered, openRevealed, question.type, onAnswer]);

  useEffect(() => {
    setAnswered(null);
    setOpenRevealed(false);
    setOpenInput('');
    setConfirmationState({ isOpen: false, selectedOptionIndex: null });
    setTimeLeft(QUESTION_DURATION);
    startTimer();

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [question, startTimer]);
  
  const handleNext = useCallback(() => {
    if (qIndex < qTotal - 1) {
      onNext();
    } else {
      onFinish();
    }
  }, [qIndex, qTotal, onNext, onFinish]);

  useEffect(() => {
    if (answered !== null || openRevealed) {
      const timer = setTimeout(() => {
        handleNext();
      }, 3000); // 3 seconds

      return () => clearTimeout(timer);
    }
  }, [answered, openRevealed, handleNext]);

  const handleOptionClick = (optionIndex: number) => {
    if (answered !== null) return;
    if (timerRef.current) clearInterval(timerRef.current); // Pause timer
    setConfirmationState({ isOpen: true, selectedOptionIndex: optionIndex });
  };

  const handleConfirmAnswer = () => {
    if (confirmationState.selectedOptionIndex === null) return;
    setAnswered(confirmationState.selectedOptionIndex);
    const isCorrect = confirmationState.selectedOptionIndex === question.ans;
    onAnswer(isCorrect);
    setConfirmationState({ isOpen: false, selectedOptionIndex: null });
  };

  const handleCancelConfirmation = () => {
    setConfirmationState({ isOpen: false, selectedOptionIndex: null });
    startTimer(); // Resume timer
  };

  const getOptionClass = (index: number) => {
    if (answered === null) {
      return 'border-[rgba(90,79,63,0.06)] bg-white hover:-translate-y-1';
    }
    if (index === question.ans) {
      return 'border-[var(--success)] bg-gradient-to-b from-[#f0fff4] to-[#e9fff0] anim-glow-correct';
    }
    if (index === answered && index !== question.ans) {
      return 'border-[var(--danger)] bg-gradient-to-b from-[#fff4f4] to-[#ffeaea] anim-shake-wrong';
    }
    return 'border-[rgba(90,79,63,0.06)] bg-white';
  };
  
  return (
    <section className="bg-[var(--card)] rounded-[10px] p-4 shadow-lg anim-zoom">
       {confirmationState.isOpen && (
        <ConfirmationDialog 
          onConfirm={handleConfirmAnswer} 
          onCancel={handleCancelConfirmation}
        />
      )}
      <div className="grid grid-cols-3 items-center text-sm text-[#6b5b4a]">
        <div className="text-right col-span-1">
          <div className={`grid grid-cols-1 ${teams.length > 2 ? 'md:grid-cols-2' : ''} gap-x-4 gap-y-1`}>
            {teams.map(team => (
              <div key={team.name} className={`p-1 rounded-md transition-all duration-300 flex items-center justify-end ${currentTeamName === team.name ? 'bg-[var(--soft)]' : ''}`}>
                <span className="truncate" title={team.name}>{team.name}: <span className="font-bold text-base">{team.score}</span></span>
                <CopticCrossIcon className="w-4 h-4 mr-2 text-[var(--accent)] opacity-60 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
            <div className={`text-3xl font-bold w-16 h-16 flex items-center justify-center rounded-full border-2 transition-colors duration-300 ${timeLeft <= 10 ? 'text-[var(--danger)] border-[var(--danger)] animate-pulse' : 'text-[var(--accent)] border-[var(--accent)]'}`}>
                {timeLeft}
            </div>
        </div>

        <div className="text-left">
          <div>السؤال: <span className="font-bold">{qIndex + 1}</span> / {qTotal}</div>
          <div className="mt-1">الفئة: <span className="font-bold">{question.category}</span></div>
        </div>
      </div>

      <hr className="my-3 border-t border-[rgba(90,79,63,0.06)]" />

      <div>
        <div className="text-center text-lg font-bold text-[var(--accent)] mb-2">
            دور فريق: {currentTeamName}
        </div>
        <div className="text-2xl font-bold text-center p-3 text-[var(--muted)]">{question.q}</div>
        
        {question.type === QuestionType.MCQ && (
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            {question.options.map((opt, i) => (
              <div key={i} onClick={() => handleOptionClick(i)} className={`w-full md:w-[48%] min-w-[210px] p-3 rounded-xl border-2 cursor-pointer transition-transform duration-150 ${getOptionClass(i)}`}>
                {opt}
              </div>
            ))}
          </div>
        )}

        {question.type === QuestionType.Open && (
           <div className="mt-3 text-center">
             <input type="text" value={openInput} onChange={(e) => setOpenInput(e.target.value)} placeholder="اكتب إجابتك..." className="p-2 rounded-lg border border-[rgba(90,79,63,0.08)] w-[70%] inline-block"/>
             <button onClick={() => {
                if (timerRef.current) clearInterval(timerRef.current);
                setOpenRevealed(true)
             }} className="px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer mr-2">اعرض الإجابة</button>
             {openRevealed && <div className="mt-3 text-sm text-[var(--accent)] font-bold">الإجابة الصحيحة: {question.ans}</div>}
           </div>
        )}
      </div>

      <div className="mt-4 flex justify-between items-center flex-wrap gap-2">
        <div className="flex gap-2 items-center flex-wrap">
          <button onClick={onPrev} className="px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer">⟵ رجوع</button>
          
          <button onClick={onShuffleQuestions} className="px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer">تغيير الأسئلة</button>
          <button onClick={onTogglePoints} className="px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer">{pointsOn ? 'نقاط: مفعل' : 'نقاط: متوقف'}</button>
          <button onClick={onToggleDeduct} className="px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer">{deductOn ? 'خصم: مفعل' : 'خصم: متوقف'}</button>
          <button onClick={onResetScore} className="px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer">إعادة تعيين النقاط</button>
        </div>
        <div>
          <button onClick={onFinish} className="px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer">انتهى اللعب</button>
        </div>
      </div>
    </section>
  );
};


const Confetti: React.FC = () => {
  return (
    <div className="confetti-container" aria-hidden="true">
      {Array.from({ length: 70 }).map((_, i) => (
        <div
          key={i}
          className="confetti"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}
    </div>
  );
};

interface ResultsScreenProps {
  teams: Team[];
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ teams, onRestart }) => {
  const maxScore = Math.max(...teams.map(t => t.score));
  const winners = teams.filter(t => t.score === maxScore); 
  
  let winnerText;
  if (winners.length === teams.length && teams.every(t => t.score === teams[0].score)) {
      winnerText = "👏 تعادل رائع بين كل الفرق! 👏";
  } else if (winners.length === 1) {
      winnerText = `🎉 تهانينا للفريق الفائز: ${winners[0].name}! 🎉`;
  } else if (winners.length > 1) {
      winnerText = `🎉 تعادل بين الفرق الفائزة: ${winners.map(w => w.name).join(' و ')}! 🎉`;
  } else {
       winnerText = "👏 مجهود رائع من كل الفرق! 👏";
  }

  return (
    <section className="bg-[var(--card)] rounded-[10px] p-5 shadow-lg text-center anim-zoom relative overflow-hidden">
      <Confetti />
      <div className="relative z-10">
        <div className="flex justify-center items-center text-[var(--accent)] opacity-50">
          <CrownIcon className="w-16 h-16" />
        </div>
        <h3 className="text-sm font-bold">النتيجة النهائية</h3>
        <p className="text-lg font-bold text-[var(--accent)] my-3">{winnerText}</p>
        <div className={`grid grid-cols-2 ${teams.length > 2 ? 'md:grid-cols-4' : 'md:grid-cols-2'} gap-4 my-3`}>
          {teams.map(team => (
            <div key={team.name} className="min-w-0">
              <div className="text-sm truncate" title={team.name}>{team.name}</div>
              <div className="text-2xl text-[var(--accent)] font-bold">{team.score}</div>
            </div>
          ))}
        </div>
        <div className="mt-3">
          <button onClick={onRestart} className="block w-full p-3 rounded-[10px] border-none bg-gradient-to-l from-[var(--accent)] to-[#e19e2b] text-white font-extrabold cursor-pointer text-lg hover:opacity-90 transition">إعادة اللعب</button>
        </div>
      </div>
    </section>
  );
};

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
    onBgFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
    toggleBgMusic: () => void;
    playEffect: (type: 'correct' | 'wrong' | 'win') => void;
    questions: Question[];
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, onBgFileChange, toggleBgMusic, playEffect, questions }) => {
    if (!isOpen) return null;

    const downloadCSV = () => {
        let csvContent = "data:text/csv;charset=utf-8,category,type,q,options,ans\n";
        questions.forEach(q => {
            const options = `"${q.options.join('|')}"`;
            const row = [q.category, q.type, `"${q.q}"`, options, `"${q.ans}"`].join(',');
            csvContent += row + "\r\n";
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "questions.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const showQuestions = () => {
        const questionsString = questions.map((q, i) => `${i + 1}. ${q.q}`).join('\n');
        alert("قائمة الأسئلة:\n" + questionsString);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 anim-zoom">
            <div className="bg-[var(--bg)] rounded-xl p-5 shadow-2xl w-11/12 max-w-lg relative max-h-[90vh] overflow-y-auto">
                <button onClick={onClose} className="absolute top-3 left-4 text-3xl font-light text-[var(--muted)] hover:text-[var(--danger)] transition-colors">&times;</button>
                <h2 className="text-2xl font-bold text-[var(--accent)] text-center mb-4">الإعدادات والتحكم</h2>

                <div className="bg-[var(--card)] rounded-[10px] p-4 shadow-lg mb-4">
                    <div className="font-extrabold text-[var(--accent)]">إعدادات صوتية</div>
                    <div className="mt-2 text-sm">تقدر ترفع لحن كيهكي من جهازك (MP3/WAV) علشان يبقى خلفية.</div>
                    <hr className="my-3 border-t border-[rgba(90,79,63,0.06)]" />
                    <div className="flex gap-2 flex-col">
                        <label className="text-sm">رفع صوت الخلفية</label>
                        <input type="file" accept="audio/*" onChange={onBgFileChange} className="text-sm"/>
                        <button onClick={toggleBgMusic} className="px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer text-sm">تشغيل/إيقاف الموسيقى</button>
                        <div className="flex gap-2 mt-2 flex-wrap">
                            <button onClick={() => playEffect('correct')} className="px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer text-sm">تشغيل صوت صح</button>
                            <button onClick={() => playEffect('wrong')} className="px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer text-sm">تشغيل صوت غلط</button>
                            <button onClick={() => playEffect('win')} className="px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer text-sm">تشغيل جرس فوز</button>
                        </div>
                    </div>
                </div>

                <div className="bg-[var(--card)] rounded-[10px] p-4 shadow-lg mb-4 text-sm">
                    <div className="font-bold">تحكم سريع بالأسئلة</div>
                    <div className="mt-2 flex gap-2 flex-col">
                        <button onClick={downloadCSV} className="w-full text-right px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer">تحميل الأسئلة CSV</button>
                        <button onClick={showQuestions} className="w-full text-right px-3 py-2 rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer">عرض/تعديل الأسئلة</button>
                    </div>
                </div>

                <div className="bg-[var(--card)] rounded-[10px] p-4 shadow-lg text-sm">
                    <div className="font-bold">ملاحظات</div>
                    <ul className="pr-5 list-disc text-right">
                        <li>كل شيء محفوظ ويعمل محليًا في المتصفح.</li>
                        <li>لو عايز تعدل الأسئلة أو تضيف صور أيقونية، كلم الخادم المسئول.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};


// --- MAIN APP COMPONENT ---

export default function App() {
  const [view, setView] = useState<'start' | 'game' | 'results'>('start');
  
  const [gameState, setGameState] = useState<{
    pool: Question[];
    idx: number;
    teams: Team[];
    mode: GameMode;
    difficulties: Difficulty[];
  }>({
    pool: [],
    idx: 0,
    teams: [],
    mode: GameMode.Quiz,
    difficulties: [],
  });

  const [pointsOn, setPointsOn] = useState(true);
  const [deductOn, setDeductOn] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const bgAudioElRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && !audioCtxRef.current) {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if(AudioContext) audioCtxRef.current = new AudioContext();
    }
  }, []);

  const playEffect = useCallback((type: 'correct' | 'wrong' | 'win') => {
    const audioCtx = audioCtxRef.current;
    if (!audioCtx) return;
    const t = audioCtx.currentTime;
    const effectVolume = 0.5;
    if (type === 'correct') {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(660, t);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(effectVolume, t + 0.02);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.frequency.exponentialRampToValueAtTime(880, t + 0.12); o.stop(t + 0.18);
    } else if (type === 'wrong') {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(200, t);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(effectVolume, t + 0.02);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.frequency.exponentialRampToValueAtTime(120, t + 0.18); o.stop(t + 0.25);
    } else if (type === 'win') {
      const freqs = [880, 1040, 1240];
      freqs.forEach((f, i) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        const tt = t + i * 0.12;
        o.type = 'triangle'; o.frequency.setValueAtTime(f, tt);
        g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(effectVolume, tt + 0.02);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(tt); o.stop(tt + 0.18);
      });
    }
  }, []);
  
  const handleBgFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (bgAudioElRef.current) {
        bgAudioElRef.current.pause();
        URL.revokeObjectURL(bgAudioElRef.current.src);
    }
    
    const url = URL.createObjectURL(file);
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = 0.2; // Lowered background music volume
    bgAudioElRef.current = audio;
    audio.play().catch(e => console.error("Audio play failed:", e));
    alert('تم رفع لحن الخلفية. استخدم زر تشغيل/إيقاف الموسيقى للتحكم.');
  };

  const toggleBgMusic = () => {
    const audio = bgAudioElRef.current;
    if (!audio) {
      alert('مفيش ملف لحن مرفوع — ارفع ملف MP3 أو WAV أولاً.');
      return;
    }
    if (audio.paused) {
      audio.play().catch(e => console.error("Audio play failed:", e));
    } else {
      audio.pause();
    }
  };

  const handleStartGame = useCallback((settings: {
    mode: GameMode;
    numQuestions: number;
    teamNames: string[];
    difficulties: Difficulty[];
  }) => {
    const questionPool = generateQuestionPool(settings.numQuestions, settings.difficulties);
    const teams = settings.teamNames.map(name => ({ name, score: 0 }));
      
    setGameState({
      pool: questionPool,
      idx: 0,
      teams: teams,
      mode: settings.mode,
      difficulties: settings.difficulties,
    });
    setView('game');
  }, []);
  
  const handleAnswer = useCallback((isCorrect: boolean) => {
      if (!pointsOn || gameState.teams.length === 0) return;
      
      const currentTeamIdx = gameState.idx % gameState.teams.length;
      const points = isCorrect ? POINTS_CORRECT : (deductOn ? POINTS_WRONG : 0);
      
      if (isCorrect) playEffect('correct'); else playEffect('wrong');

      setGameState(prev => {
          const newTeams = prev.teams.map((team, index) => {
              if (index === currentTeamIdx) {
                  return { ...team, score: team.score + points };
              }
              return team;
          });
          return { ...prev, teams: newTeams };
      });
  }, [pointsOn, deductOn, gameState.idx, gameState.teams.length, playEffect]);
  
  const handleNextQ = useCallback(() => {
    if (gameState.idx < gameState.pool.length - 1) {
      setGameState(prev => ({ ...prev, idx: prev.idx + 1 }));
    }
  }, [gameState.idx, gameState.pool.length]);

  const handlePrevQ = useCallback(() => {
    if (gameState.idx > 0) {
      setGameState(prev => ({ ...prev, idx: prev.idx - 1 }));
    }
  }, [gameState.idx]);
  
  const handleFinishGame = useCallback(() => {
    playEffect('win');
    setView('results');
  }, [playEffect]);
  
  const handleRestart = useCallback(() => {
    setView('start');
  }, []);

  const handleResetScore = useCallback(() => {
    setGameState(prev => ({
        ...prev,
        teams: prev.teams.map(team => ({...team, score: 0})),
    }));
  }, []);
  
  const handleShuffleQuestions = useCallback(() => {
    setGameState(prev => {
        const newPool = generateQuestionPool(prev.pool.length, prev.difficulties);
        return {
            ...prev,
            pool: newPool,
            idx: 0,
            teams: prev.teams.map(team => ({ ...team, score: 0 })),
        };
    });
  }, []);


  const renderContent = () => {
    switch (view) {
      case 'game':
        if (gameState.pool.length === 0 || gameState.teams.length === 0) return <StartScreen onStartGame={handleStartGame} />;
        const currentTeamIndex = gameState.idx % gameState.teams.length;
        const currentTeamName = gameState.teams[currentTeamIndex]?.name || '';
        return <GameScreen
          question={gameState.pool[gameState.idx]}
          qIndex={gameState.idx}
          qTotal={gameState.pool.length}
          teams={gameState.teams}
          mode={gameState.mode}
          currentTeamName={currentTeamName}
          onAnswer={handleAnswer}
          onNext={handleNextQ}
          onPrev={handlePrevQ}
          onFinish={handleFinishGame}
          onTogglePoints={() => setPointsOn(p => !p)}
          onToggleDeduct={() => setDeductOn(d => !d)}
          onResetScore={handleResetScore}
          onShuffleQuestions={handleShuffleQuestions}
          pointsOn={pointsOn}
          deductOn={deductOn}
        />;
      case 'results':
        return <ResultsScreen teams={gameState.teams} onRestart={handleRestart} />;
      case 'start':
      default:
        return <StartScreen onStartGame={handleStartGame} />;
    }
  };

  return (
    <div className="container max-w-6xl mx-auto p-4">
      <header className="flex justify-between items-center py-3 px-2">
        <div>
            <h1 className="m-0 text-[var(--accent)] text-3xl font-extrabold">من سيربح الإكليل؟</h1>
            <div className="text-[#6b5b4a] text-sm">نسخة مدارس الأحد (80 سؤال)</div>
        </div>
        <div className="text-left">
          <div className="text-sm">نظام النقاط: +10 / -5</div>
          <div className="mt-2">
            <button className="px-4 py-2 text-sm rounded-lg border border-[rgba(90,79,63,0.08)] bg-white cursor-pointer" onClick={() => setIsSettingsOpen(true)}>⚙️ الإعدادات والتحكم</button>
          </div>
        </div>
      </header>

      <main className="w-full">
        {renderContent()}
      </main>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)}
        onBgFileChange={handleBgFileChange} 
        toggleBgMusic={toggleBgMusic}
        playEffect={playEffect} 
        questions={ALL_QUESTIONS} 
      />

      <footer className="mt-4 text-center text-[#7a6b57] text-sm">
        <p className="mt-2 font-mono">petar.naeem</p>
        <p className="mt-1 font-mono text-xs">01070886619 / 01228339518</p>
      </footer>
    </div>
  );
}
