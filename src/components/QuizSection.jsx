import React, { useState } from 'react';
import { Sparkles, RotateCcw, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS, QUIZ_PROFILES } from '../data/clubData';
import { SKETCH_RADIUS } from '../config/theme';

export default function QuizSection({ onApplyQuizPole }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleSelectOption = (pole) => {
    const updated = [...answers, pole];
    setAnswers(updated);
    setCurrentStep(currentStep + 1);
  };

  const resetQuiz = () => {
    setAnswers([]);
    setCurrentStep(0);
  };

  const computeWinnerPole = () => {
    const counts = { cosplay: 0, gaming: 0, anime: 0 };
    answers.forEach((p) => {
      counts[p] = (counts[p] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  };

  const isFinished = currentStep >= QUIZ_QUESTIONS.length;
  const winnerKey = isFinished ? computeWinnerPole() : null;
  const resultProfile = winnerKey ? QUIZ_PROFILES[winnerKey] : null;

  return (
    <section id="quiz" className="py-20 px-6 max-w-4xl mx-auto border-t-2 border-dashed border-pencil/40">
      <div className="text-center mb-10 space-y-2">
        <span
          style={{ borderRadius: SKETCH_RADIUS.wobblyPill }}
          className="inline-block bg-marker text-white border-2 border-pencil px-4 py-1 text-base shadow-sketch-sm -rotate-1"
        >
          Test de Personnalité • 30 Secondes
        </span>
        <h2 className="text-4xl md:text-5xl text-pencil">
          Quel type d&apos;<span className="text-marker">Otaku ESGIS</span> es-tu ?
        </h2>
      </div>

      <div
        style={{ borderRadius: SKETCH_RADIUS.wobblyCard }}
        className="relative bg-postit border-[3px] border-pencil shadow-sketch-lg p-6 md:p-10"
      >
        <div className="sketch-tack" />

        {!isFinished ? (
          <div className="space-y-6">
            {/* Barre de progression croquis */}
            <div className="flex items-center justify-between text-base font-bold border-b-2 border-dashed border-pencil/40 pb-3">
              <span>
                Question {currentStep + 1} sur {QUIZ_QUESTIONS.length}
              </span>
              <span className="text-ballpoint">
                {Math.round(((currentStep + 1) / QUIZ_QUESTIONS.length) * 100)}% complété
              </span>
            </div>

            <h3 className="text-2xl md:text-3xl text-pencil">
              {QUIZ_QUESTIONS[currentStep].question}
            </h3>

            <div className="space-y-3.5">
              {QUIZ_QUESTIONS[currentStep].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.pole)}
                  style={{ borderRadius: SKETCH_RADIUS.wobbly }}
                  className="w-full text-left bg-white hover:bg-ballpoint hover:text-white border-[3px] border-pencil shadow-sketch-sm p-4 text-lg transition-transform duration-100 hover:-translate-y-0.5 flex items-center justify-between gap-3"
                >
                  <span>
                    <strong className="mr-2">{String.fromCharCode(65 + idx)}.</strong>
                    {opt.text}
                  </span>
                  <ArrowRight className="w-5 h-5 shrink-0" strokeWidth={2.5} />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center space-y-6 py-4">
            <div
              style={{ borderRadius: SKETCH_RADIUS.wobblyPill }}
              className="inline-flex items-center gap-2 bg-pencil text-paper px-5 py-1.5 text-base font-bold -rotate-1"
            >
              <Sparkles className="w-4 h-4 text-postit" />
              <span>{resultProfile.badge}</span>
            </div>

            <h3 className="text-3xl md:text-4xl text-marker">{resultProfile.title}</h3>

            <p className="text-lg md:text-xl text-pencil max-w-2xl mx-auto leading-relaxed bg-white border-2 border-pencil p-5 shadow-sketch-sm">
              {resultProfile.description}
            </p>

            <div className="bg-paper border-2 border-dashed border-pencil p-4 max-w-md mx-auto">
              <span className="text-sm uppercase tracking-wider block text-pencil/70">
                Pôle recommandé pour toi :
              </span>
              <strong className="font-heading text-2xl text-ballpoint">
                {resultProfile.poleName}
              </strong>
            </div>

            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <a
                href="#adhesion"
                onClick={() => onApplyQuizPole(resultProfile.poleName)}
                className="btn-sketch px-6 py-3 text-lg md:text-xl font-bold inline-flex items-center gap-2"
              >
                <span>M&apos;inscrire dans ce pôle</span>
                <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
              </a>

              <button
                onClick={resetQuiz}
                className="btn-sketch-secondary px-5 py-3 text-lg inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={2.5} />
                <span>Recommencer</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}