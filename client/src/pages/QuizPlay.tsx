// src/pages/QuizPlay.tsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchQuizById, saveResult } from "../lib/api";
import type { Result, Quiz } from "../types";
import QuizResult from "../components/QuizResult";

export default function QuizPlay() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const q = await fetchQuizById(id);
        setQuiz(q);
      } catch (e: any) {
        setError(e?.message || 'Erreur de chargement');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [finalResult, setFinalResult] = useState<Result | null>(null);

  if (loading) {
    return (
      <div className="container-app py-8">
        <p className="text-gray-600">Chargement…</p>
      </div>
    );
  }

  if (error || !quiz) {
    return (
      <div className="container-app py-8">
        <p className="text-gray-600">{error || 'Quiz introuvable.'}</p>
      </div>
    );
  }

  const theQuiz = quiz as Quiz;
  const q = theQuiz.questions[current];

  function onSelect(optId: string) {
    setSelected(optId);
  }

  function onNext() {
    if (!selected) return;

    const isCorrect = q.options.some((o: { id: string; isCorrect: boolean }) => o.id === selected && o.isCorrect);
    const nextScore = isCorrect ? score + 1 : score;
    const nextIndex = current + 1;

    if (nextIndex < theQuiz.questions.length) {
      setScore(nextScore);
      setSelected(null);
      setCurrent(nextIndex);
    } else {
      const result: Result = {
        id: crypto.randomUUID(),
        quizId: theQuiz.id,
        score: nextScore,
        total: theQuiz.questions.length,
        date: new Date().toISOString(),
      };
      setFinalResult(result);
      setShowResult(true);
    }
  }

  const handleContinue = async () => {
    if (finalResult) {
      await saveResult(finalResult);
      navigate(`/results/${finalResult.id}`, { state: finalResult, replace: true });
    }
  };

  const handleRetry = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setShowResult(false);
    setFinalResult(null);
  };

  return (
    <>
      <div className="container-app py-8 max-w-2xl">
        <div className="card">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">{theQuiz.title}</h1>
            <span className="text-sm text-gray-500">
              Question {current + 1}/{theQuiz.questions.length}
            </span>
          </div>

          <p className="mt-4 font-medium">{q.text}</p>

          <div className="mt-4 grid gap-3">
            {q.options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => onSelect(opt.id)}
                className={`btn justify-between ${
                  selected === opt.id ? "ring-2 ring-brand-500" : ""
                }`}
              >
                <span>{opt.text}</span>
                {selected === opt.id && (
                  <span className="text-xs">Sélectionné</span>
                )}
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-gray-600">Score: {score}</span>
            <button
              className="btn btn-primary"
              onClick={onNext}
              disabled={!selected}
            >
              {current + 1 < theQuiz.questions.length ? "Suivant" : "Terminer"}
            </button>
          </div>
        </div>
      </div>

      {/* Composant de célébration */}
      {showResult && finalResult && (
        <QuizResult
          score={finalResult.score}
          total={finalResult.total}
          onContinue={handleContinue}
          onRetry={handleRetry}
        />
      )}
    </>
  );
}
