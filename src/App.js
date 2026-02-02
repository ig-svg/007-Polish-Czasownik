import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Check,
  X,
  ArrowRight,
  RefreshCw,
  Trophy,
  Brain,
  ChevronRight,
  ChevronLeft,
  List,
  ExternalLink,
} from "lucide-react";

/**
 * ⚙️ НАЛАШТУВАННЯ ДЛЯ КОРИСТУВАЧА
 */
const GOOGLE_DOC_URL = "#"; // Посилання на ваші правила
const NEXT_APP_URL = "#"; // Посилання на ТЕМУ 8
const PREV_APP_URL = "#"; // Посилання на ТЕМУ 6 (Miejscownik)
const MENU_APP_URL = "#"; // Посилання на ГОЛОВНЕ МЕНЮ

// --- БАЗА ПИТАНЬ (50 шт) - CZASOWNIK (TERAŹNIEJSZY) ---
const QUESTIONS_DB = [
  // --- BYĆ (Бути) - Фундамент ---
  {
    text: "Ja ______ (być) w domu.",
    options: ["jestem", "jesteś", "jest"],
    correct: 0,
    explanation: "Ja jestem.",
  },
  {
    text: "Ty ______ (być) studentem.",
    options: ["jesteś", "jestem", "jest"],
    correct: 0,
    explanation: "Ty jesteś.",
  },
  {
    text: "On ______ (być) wysoki.",
    options: ["jest", "jesteś", "są"],
    correct: 0,
    explanation: "On jest.",
  },
  {
    text: "My ______ (być) Polakami.",
    options: ["jesteśmy", "jesteście", "są"],
    correct: 0,
    explanation: "My jesteśmy.",
  },
  {
    text: "Wy ______ (być) zmęczeni.",
    options: ["jesteście", "jesteśmy", "są"],
    correct: 0,
    explanation: "Wy jesteście.",
  },
  {
    text: "Oni ______ (być) w pracy.",
    options: ["są", "jest", "będą"],
    correct: 0,
    explanation: "Oni są.",
  },

  // --- MIEĆ (Мати) - Фундамент ---
  {
    text: "Ja ______ (mieć) psa.",
    options: ["mam", "masz", "ma"],
    correct: 0,
    explanation: "Ja mam.",
  },
  {
    text: "Czy ty ______ (mieć) czas?",
    options: ["masz", "mam", "ma"],
    correct: 0,
    explanation: "Ty masz.",
  },
  {
    text: "Ona ______ (mieć) siostrę.",
    options: ["ma", "masz", "mamy"],
    correct: 0,
    explanation: "Ona ma.",
  },
  {
    text: "My ______ (mieć) pytanie.",
    options: ["mamy", "macie", "mają"],
    correct: 0,
    explanation: "My mamy.",
  },
  {
    text: "Czy wy ______ (mieć) samochód?",
    options: ["macie", "mamy", "mają"],
    correct: 0,
    explanation: "Wy macie.",
  },
  {
    text: "One ______ (mieć) kota.",
    options: ["mają", "mamy", "macie"],
    correct: 0,
    explanation: "One mają.",
  },

  // --- Група I (-m / -sz): Інфінітив на -AĆ ---
  {
    text: "Ja ______ (czytać) książkę.",
    options: ["czytam", "czytasz", "czytają"],
    correct: 0,
    explanation: "Ja czyta-m.",
  },
  {
    text: "Co ty ______ (czytać)?",
    options: ["czytasz", "czytam", "czyta"],
    correct: 0,
    explanation: "Ty czyta-sz.",
  },
  {
    text: "My ______ (mieszkać) w Polsce.",
    options: ["mieszkamy", "mieszkacie", "mieszkają"],
    correct: 0,
    explanation: "My mieszka-my.",
  },
  {
    text: "Gdzie wy ______ (mieszkać)?",
    options: ["mieszkacie", "mieszkamy", "mieszkasz"],
    correct: 0,
    explanation: "Wy mieszka-cie.",
  },
  {
    text: "Oni ______ (kochać) muzykę.",
    options: ["kochają", "kochamy", "kocha"],
    correct: 0,
    explanation: "Oni kochają (-ją).",
  },
  {
    text: "Ona ______ (słuchać) radia.",
    options: ["słucha", "słuchasz", "słucham"],
    correct: 0,
    explanation: "Ona słucha (основа без закінчення).",
  },
  {
    text: "Ja ______ (przepraszać).",
    options: ["przepraszam", "przepraszasz", "przeprasza"],
    correct: 0,
    explanation: "Ja przeprasza-m.",
  },
  {
    text: "Ty ______ (czekać) na autobus.",
    options: ["czekasz", "czekam", "czeka"],
    correct: 0,
    explanation: "Ty czeka-sz.",
  },
  {
    text: "My ______ (rozmawiać).",
    options: ["rozmawiamy", "rozmawiam", "rozmawiają"],
    correct: 0,
    explanation: "My rozmawia-my.",
  },
  {
    text: "Oni ______ (oglądać) TV.",
    options: ["oglądają", "oglądamy", "ogląda"],
    correct: 0,
    explanation: "Oni ogląda-ją.",
  },

  // --- Група II (-ę / -isz/ysz): Інфінітив на -IĆ/-YĆ ---
  {
    text: "Ja ______ (robić) zakupy.",
    options: ["robię", "robisz", "robi"],
    correct: 0,
    explanation: "Ja robi-ę.",
  },
  {
    text: "Co ty ______ (robić)?",
    options: ["robisz", "robię", "robi"],
    correct: 0,
    explanation: "Ty rob-isz.",
  },
  {
    text: "On ______ (mówić) po polsku.",
    options: ["mówi", "mówisz", "mówię"],
    correct: 0,
    explanation: "On mów-i.",
  },
  {
    text: "My ______ (lubić) kawę.",
    options: ["lubimy", "lubię", "lubią"],
    correct: 0,
    explanation: "My lub-imy.",
  },
  {
    text: "Wy ______ (musieć) to zrobić.",
    options: ["musicie", "musimy", "muszą"],
    correct: 0,
    explanation: "Wy mus-icie (musieć -> musicie).",
  },
  {
    text: "Oni ______ (spać).",
    options: ["śpią", "śpi", "śpimy"],
    correct: 0,
    explanation: "Oni śpi-ą (звук 'a' повертається).",
  },
  {
    text: "Ja ______ (uczyć się) polskiego.",
    options: ["uczę się", "uczysz się", "uczy się"],
    correct: 0,
    explanation: "Ja ucz-ę się.",
  },
  {
    text: "Ty ______ (uczyć się) szybko.",
    options: ["uczysz się", "uczę się", "uczycie się"],
    correct: 0,
    explanation: "Ty ucz-ysz się (-ysz після твердих).",
  },
  {
    text: "Ona ______ (myśleć) o tobie.",
    options: ["myśli", "myślę", "myślisz"],
    correct: 0,
    explanation: "Ona myśl-i (хоча інфінітив на -eć).",
  },
  {
    text: "My ______ (chodzić) do kina.",
    options: ["chodzimy", "chodzę", "chodzą"],
    correct: 0,
    explanation: "My chodz-imy.",
  },

  // --- Група III (-ę / -esz): Різні інфінітиви ---
  {
    text: "Ja ______ (pisać) list.",
    options: ["piszę", "piszesz", "pisa"],
    correct: 0,
    explanation: "Ja pisz-ę (s змінюється на sz).",
  },
  {
    text: "Ty ______ (pisać) maila.",
    options: ["piszesz", "piszę", "pisze"],
    correct: 0,
    explanation: "Ty pisz-esz.",
  },
  {
    text: "On ______ (iść) do domu.",
    options: ["idzie", "idę", "idziesz"],
    correct: 0,
    explanation: "On idzi-e.",
  },
  {
    text: "My ______ (iść) na spacer.",
    options: ["idziemy", "idziecie", "idą"],
    correct: 0,
    explanation: "My idzi-emy.",
  },
  {
    text: "Oni ______ (iść) szybko.",
    options: ["idą", "idzie", "idzą"],
    correct: 0,
    explanation: "Oni id-ą.",
  },
  {
    text: "Ja ______ (pić) wodę.",
    options: ["piję", "pijesz", "pię"],
    correct: 0,
    explanation: "Pić -> Pij-ę.",
  },
  {
    text: "Ty ______ (pić) sok.",
    options: ["pijesz", "pije", "pij"],
    correct: 0,
    explanation: "Ty pij-esz.",
  },
  {
    text: "On ______ (brać) prysznic.",
    options: ["bierze", "biorę", "bierzesz"],
    correct: 0,
    explanation: "Brać -> On bierze (rz).",
  },
  {
    text: "Ja ______ (brać) leki.",
    options: ["biorę", "bierzysz", "bierę"],
    correct: 0,
    explanation: "Ja bior-ę (r).",
  },
  {
    text: "My ______ (jeździć) autem.",
    options: ["jeździmy", "jeżdżę", "jeźdzą"],
    correct: 0,
    explanation: "My jeźdz-imy (Група II, але важке слово).",
  },

  // --- Дієслова на -OWAĆ (Трансформери -uj-) ---
  {
    text: "Ja ______ (pracować).",
    options: ["pracuję", "pracowam", "pracujesz"],
    correct: 0,
    explanation: "-ować змінюється на -uj- + ę.",
  },
  {
    text: "Gdzie ty ______ (pracować)?",
    options: ["pracujesz", "pracuje", "pracować"],
    correct: 0,
    explanation: "-uj- + esz.",
  },
  {
    text: "On ______ (studiować).",
    options: ["studiuje", "studiowasz", "studia"],
    correct: 0,
    explanation: "-uj- + e.",
  },
  {
    text: "My ______ (kupować) chleb.",
    options: ["kupujemy", "kupujecie", "kupują"],
    correct: 0,
    explanation: "-uj- + emy.",
  },
  {
    text: "Wy ______ (podróżować).",
    options: ["podróżujecie", "podróżujemy", "podróżują"],
    correct: 0,
    explanation: "-uj- + ecie.",
  },
  {
    text: "Oni ______ (dziękować).",
    options: ["dziękują", "dziękujemy", "dziękuj"],
    correct: 0,
    explanation: "-uj- + ą.",
  },
  {
    text: "Ja ______ (gotować) obiad.",
    options: ["gotuję", "gotowam", "gotujesz"],
    correct: 0,
    explanation: "Gotować -> Gotuj-ę.",
  },
  {
    text: "Co ty ______ (gotować)?",
    options: ["gotujesz", "gotuje", "gotują"],
    correct: 0,
    explanation: "Gotować -> Gotuj-esz.",
  },

  // --- Мікс ---
  {
    text: "Co ______ (słychać)?",
    options: ["słychać", "słuchasz", "słyszeć"],
    correct: 0,
    explanation: "Безособова форма: Co słychać? (Як справи?).",
  },
  {
    text: "Ja nie ______ (rozumieć).",
    options: ["rozumiem", "rozumiesz", "rozumie"],
    correct: 0,
    explanation: "Rozumieć -> Rozumie-m (як Група I, хоча на -eć!).",
  },
  {
    text: "Ty ______ (wiedzieć) to?",
    options: ["wiesz", "wiem", "wie"],
    correct: 0,
    explanation: "Wiedzieć (знати) -> Wiesz (нерегулярне).",
  },
  {
    text: "On ______ (jeść) śniadanie.",
    options: ["je", "jem", "jesz"],
    correct: 0,
    explanation: "Jeść -> On je.",
  },
];

const PolishTrainerT7 = () => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [showTheory, setShowTheory] = useState(true);

  // Ініціалізація
  useEffect(() => {
    restartGame();
  }, []);

  const restartGame = () => {
    const shuffled = [...QUESTIONS_DB].sort(() => 0.5 - Math.random());
    setShuffledQuestions(shuffled);
    setCurrentQIndex(0);
    setScore(0);
    setCompleted(false);
    setShowFeedback(false);
    setSelectedOption(null);
  };

  const handleOptionClick = (index) => {
    if (showFeedback) return;

    const question = shuffledQuestions[currentQIndex];
    const correct = index === question.correct;

    setSelectedOption(index);
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQIndex < shuffledQuestions.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
      setShowFeedback(false);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  // --- RENDERERS ---

  if (shuffledQuestions.length === 0)
    return <div className="p-10 text-center">Завантаження...</div>;

  const question = shuffledQuestions[currentQIndex];
  const progressPercentage = Math.round(
    (currentQIndex / shuffledQuestions.length) * 100
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      {/* 1. HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
              A1
            </span>
            <h1 className="font-bold text-slate-800 truncate">
              Тема 7: Czasownik
            </h1>
          </div>

          <div className="flex items-center gap-1">
            {/* Назад */}
            <a
              href={PREV_APP_URL}
              className={`p-2 rounded-full transition-colors ${
                PREV_APP_URL === "#"
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              title="Попередня тема"
            >
              <ChevronLeft size={24} />
            </a>

            {/* МЕНЮ */}
            <a
              href={MENU_APP_URL}
              className={`p-2 rounded-full transition-colors ${
                MENU_APP_URL === "#"
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              title="Усі теми"
            >
              <List size={24} />
            </a>

            {/* Вперед */}
            <a
              href={NEXT_APP_URL}
              className={`p-2 rounded-full transition-colors ${
                NEXT_APP_URL === "#"
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              title="Наступна тема"
            >
              <ChevronRight size={24} />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-xl mx-auto w-full p-4 md:p-6 flex flex-col">
        {/* 2. THEORY BLOCK (Collapsible) */}
        <div className="mb-6 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div
            onClick={() => setShowTheory(!showTheory)}
            className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors"
          >
            <div className="flex items-center gap-2 font-semibold text-blue-700">
              <BookOpen size={20} />
              <span>Експрес-правила</span>
            </div>
            <span className="text-xs text-slate-400">
              {showTheory ? "Згорнути" : "Показати"}
            </span>
          </div>

          {showTheory && (
            <div className="p-5 text-sm leading-relaxed text-slate-700 space-y-4">
              <p>
                <b>Czasownik (Дієслово)</b> — Теперішній час. Дивимося на
                закінчення інфінітива.
              </p>

              <div className="grid grid-cols-1 gap-2">
                <div className="p-2 bg-blue-50 rounded border border-blue-100">
                  <strong className="block text-blue-800">
                    1. Група -M / -SZ (Інфінітив на -AĆ):
                  </strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      Ja czyta<b>m</b>, Ty czyta<b>sz</b>.
                    </li>
                    <li>
                      On czyta, My czyta<b>my</b>, Oni czyta<b>ją</b>.
                    </li>
                  </ul>
                </div>

                <div className="p-2 bg-green-50 rounded border border-green-100">
                  <strong className="block text-green-800">
                    2. Група -Ę / -ISZ (Інфінітив на -IĆ / -YĆ):
                  </strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      Ja robi<b>ę</b>, Ty rob<b>isz</b>.
                    </li>
                    <li>
                      On rob<b>i</b>, My rob<b>imy</b>, Oni robi<b>ą</b>.
                    </li>
                  </ul>
                </div>

                <div className="p-2 bg-amber-50 rounded border border-amber-100">
                  <strong className="block text-amber-800">
                    3. Група -Ę / -ESZ (Інфінітив на -OWAĆ та ін.):
                  </strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      Prac<b>ować</b> &rarr; Ja prac<b>uję</b>, Ty prac
                      <b>ujesz</b>.
                    </li>
                    <li>
                      Pi<b>sać</b> &rarr; Ja pi<b>szę</b>, Ty pi<b>szesz</b>.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 mt-2">
                <a
                  href={GOOGLE_DOC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider ${
                    GOOGLE_DOC_URL === "#"
                      ? "text-slate-400 cursor-not-allowed"
                      : "text-blue-600 hover:underline"
                  }`}
                >
                  <ExternalLink size={14} />
                  {GOOGLE_DOC_URL === "#"
                    ? "Детальні правила (Скоро)"
                    : "Відкрити повні правила"}
                </a>
              </div>
            </div>
          )}
        </div>

        {/* 3. GAME ZONE */}
        {!completed ? (
          <div className="flex-1 flex flex-col justify-center">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center mb-6 min-h-[160px] flex flex-col items-center justify-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                Питання {currentQIndex + 1} з {shuffledQuestions.length}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 leading-tight">
                {question.text}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 mb-6">
              {question.options.map((opt, idx) => {
                let btnClass =
                  "p-4 rounded-xl font-semibold text-lg transition-all border-2 text-left relative ";

                if (showFeedback) {
                  if (idx === question.correct) {
                    btnClass += "bg-green-100 border-green-500 text-green-800";
                  } else if (selectedOption === idx) {
                    btnClass += "bg-red-100 border-red-500 text-red-800";
                  } else {
                    btnClass += "bg-white border-slate-100 text-slate-300";
                  }
                } else {
                  btnClass +=
                    "bg-white border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 shadow-sm active:scale-[0.98]";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(idx)}
                    disabled={showFeedback}
                    className={btnClass}
                  >
                    {opt}
                    {showFeedback && idx === question.correct && (
                      <Check
                        size={20}
                        className="absolute right-4 top-1/2 -translate-y-1/2"
                      />
                    )}
                    {showFeedback &&
                      idx !== question.correct &&
                      selectedOption === idx && (
                        <X
                          size={20}
                          className="absolute right-4 top-1/2 -translate-y-1/2"
                        />
                      )}
                  </button>
                );
              })}
            </div>

            {showFeedback && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                {!isCorrect && (
                  <div className="bg-red-50 text-red-800 p-4 rounded-xl mb-4 text-sm border border-red-100 flex gap-3 items-start">
                    <Brain size={20} className="shrink-0 mt-0.5" />
                    <div>
                      <strong>Підказка:</strong> {question.explanation}
                    </div>
                  </div>
                )}

                <button
                  onClick={handleNext}
                  className={`w-full p-4 rounded-xl font-bold text-lg text-white shadow-lg flex items-center justify-center gap-2 transition-all ${
                    isCorrect
                      ? "bg-green-600 hover:bg-green-700 shadow-green-200"
                      : "bg-slate-800 hover:bg-slate-900 shadow-slate-300"
                  }`}
                >
                  {currentQIndex < shuffledQuestions.length - 1
                    ? "Далі"
                    : "Завершити"}{" "}
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
            <div className="mb-6">
              {score === shuffledQuestions.length ? (
                <Trophy size={80} className="text-yellow-500 mx-auto" />
              ) : score >= shuffledQuestions.length * 0.8 ? (
                <Trophy size={80} className="text-blue-500 mx-auto" />
              ) : (
                <RefreshCw size={80} className="text-slate-300 mx-auto" />
              )}
            </div>

            <h2 className="text-3xl font-bold text-slate-800 mb-2">
              {score === shuffledQuestions.length
                ? "Ідеально!"
                : "Тренування завершено!"}
            </h2>
            <p className="text-slate-500 mb-8 text-lg">
              Ваш результат: <strong className="text-slate-800">{score}</strong>{" "}
              з {shuffledQuestions.length}
            </p>

            <button
              onClick={restartGame}
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
            >
              <RefreshCw size={20} />
              Почати знову
            </button>
          </div>
        )}
      </main>

      {!completed && (
        <footer className="bg-white border-t border-slate-100 p-4">
          <div className="max-w-xl mx-auto">
            <div className="flex justify-between text-xs font-bold text-slate-400 mb-2">
              <span>Прогрес</span>
              <span>
                {Math.round((score / (currentQIndex + 1)) * 100) || 0}% Успіху
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default PolishTrainerT7;
