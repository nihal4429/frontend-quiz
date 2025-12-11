"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";

type Question = {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
};

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correctIndex: 1
  },
  {
    id: 2,
    text: "What would you probably find in your fridge?",
    options: ["Shoes", "Ice Cream", "Books"],
    correctIndex: 1
  },
  {
    id: 3,
    text: "What color are bananas?",
    options: ["Blue", "Yellow", "Red"],
    correctIndex: 1
  },
  {
    id: 4,
    text: "How many stars are there in the sky?",
    options: ["Two", "Infinite", "One hundred"],
    correctIndex: 1
  }
];

type View = "quiz" | "result";

function PawIcon() {
  return (
    <div className="relative h-32 w-24">
      <div className="absolute bottom-0 left-1/2 h-24 w-18 -translate-x-1/2 rounded-[999px] bg-white shadow-[0_8px_16px_rgba(148,163,184,0.6)]">
        <div className="absolute inset-x-3 bottom-3 h-16 rounded-full bg-gradient-to-b from-[#ffc1d2] to-[#ff91b4] shadow-inner" />
      </div>
    </div>
  );
}

export function Quiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => Array(QUESTIONS.length).fill(null)
  );
  const [view, setView] = useState<View>("quiz");

  const totalQuestions = QUESTIONS.length;
  const currentQuestion = QUESTIONS[currentIndex];
  const selected = answers[currentIndex];

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalQuestions - 1;

  const scorePercentage = useMemo(() => {
   const correct = answers.reduce<number>((acc, answer, index) => {
  if (answer === null) return acc;

  const question = QUESTIONS[index];
  if (!question) return acc;

  return answer === question.correctIndex ? acc + 1 : acc;
}, 0);


    return Math.round((correct / totalQuestions) * 100);
  }, [answers, totalQuestions]);

  const handleSelectOption = (optionIndex: number) => {
    setAnswers((prev) => {
      const updated = [...prev];
      updated[currentIndex] = optionIndex;
      return updated;
    });
  };

  const goToNext = () => {
    if (isLast || selected === null) return;
    setCurrentIndex((prev) => Math.min(prev + 1, totalQuestions - 1));
  };

  const goToPrev = () => {
    if (isFirst) return;
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    if (selected === null) return;
    setView("result");
  };

  const handleRestart = () => {
    setAnswers(Array(QUESTIONS.length).fill(null));
    setCurrentIndex(0);
    setView("quiz");
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl rounded-[54px] border border-white/80 bg-white/15 p-3 shadow-quizOuter">
        <section
          aria-label="Quiz"
          className="relative w-full rounded-[46px] bg-quiz-card px-8 py-10 shadow-quizInner md:px-16 md:py-14"
        >
          {/* Bubble + paw bottom-left */}
          <div className="pointer-events-none absolute -bottom-16 left-10 hidden md:block">
            <div className="relative flex items-end gap-4">
              <div className="relative rounded-[28px] border-[3px] border-[#29a3d3] bg-white px-6 py-3 font-hand text-lg text-[#194155] shadow-md">
                Best of Luck!
                <div className="absolute left-10 top-full h-4 w-6 -translate-y-1 rotate-6 border-b-[3px] border-r-[3px] border-[#29a3d3] bg-white" />
              </div>
              <PawIcon />
            </div>
          </div>

          <div className="space-y-10">
            <header className="text-center">
              <h1 className="font-display italic text-[48px] font-semibold tracking-[0.04em] text-transparent md:text-[56px] bg-gradient-to-r from-quiz-title-dark via-quiz-title-mid to-quiz-title-light bg-clip-text">
                Test Your Knowledge
              </h1>

              <div className="mt-5 inline-flex items-center justify-center rounded-full bg-white px-10 py-3 text-sm font-medium text-slate-700 shadow-sm">
                Answer all questions to see your results
              </div>
            </header>

            {view === "quiz" && (
              <>
                {/* Segmented progress bar like Figma:
                    bars up to current question are dark, remaining light.
                    User can't move forward without answering, so this animates as they progress.
                 */}
                <div className="mx-auto mt-8 flex max-w-lg items-center justify-center gap-14">
                  {QUESTIONS.map((q, index) => {
                    const active = index <= currentIndex;
                    return (
                      <div
                        key={q.id}
                        className={clsx(
                          "h-[4px] w-40 rounded-full bg-[#e8eaec] transition-colors duration-200",
                          active && "bg-[#183644]"
                        )}
                      />
                    );
                  })}
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentQuestion.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="mt-10"
                  >
                    <fieldset className="space-y-6">
                      <legend className="mb-3 text-center text-base font-semibold text-[#1b3b4a] md:text-lg">
                        <span className="mr-2 text-base font-semibold">
                          {currentIndex + 1}.
                        </span>
                        {currentQuestion.text}
                      </legend>

                      <div
                        role="radiogroup"
                        aria-label={currentQuestion.text}
                        className="space-y-4"
                      >
                        {currentQuestion.options.map((option, index) => {
                          const isSelected = selected === index;

                          return (
                            <motion.label
                              key={option}
                              whileHover={{ y: -1 }}
                              className={clsx(
                                "flex cursor-pointer items-center justify-between rounded-[18px] border px-8 py-4 text-sm md:text-base lg:text-lg",
                                "transition-all duration-200",
                                isSelected
                                  ? "border-[#74c0ff] bg-gradient-to-r from-quiz-sky-medium to-quiz-sky-light shadow"
                                  : "border-transparent bg-gradient-to-r from-quiz-sky-light to-white hover:border-[#a6d8ff]"
                              )}
                            >
                              <span className="flex-1 text-slate-800">
                                {option}
                              </span>
                              <input
                                type="radio"
                                name={`question-${currentQuestion.id}`}
                                className="sr-only"
                                checked={isSelected}
                                onChange={() => handleSelectOption(index)}
                                aria-label={option}
                              />
                            </motion.label>
                          );
                        })}
                      </div>
                    </fieldset>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-10 flex items-center justify-between">
                  <p className="text-xs font-medium tracking-wide text-slate-500 md:text-sm">
                    Question {currentIndex + 1} of {totalQuestions}
                  </p>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={goToPrev}
                      disabled={isFirst}
                      className={clsx(
                        "flex h-9 w-9 items-center justify-center rounded-[10px] border text-base transition-all bg-gradient-to-br from-quiz-sky-light to-white text-[#123041]",
                        "shadow-sm border-[#d3efff]",
                        !isFirst
                          ? "hover:shadow-md hover:translate-y-[-1px]"
                          : "opacity-40 cursor-not-allowed"
                      )}
                      aria-label="Previous question"
                    >
                      ←
                    </button>

                    {isLast ? (
                      <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={selected === null}
                        className={clsx(
                          "flex h-9 min-w-[72px] items-center justify-center rounded-[10px] border text-xs font-semibold uppercase tracking-wide transition-all bg-gradient-to-br from-quiz-sky-light to-white text-[#123041]",
                          "shadow-sm border-[#d3efff]",
                          selected === null
                            ? "opacity-40 cursor-not-allowed"
                            : "hover:shadow-md hover:translate-y-[-1px]"
                        )}
                      >
                        Submit
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={goToNext}
                        disabled={selected === null}
                        className={clsx(
                          "flex h-9 w-9 items-center justify-center rounded-[10px] border text-base transition-all bg-gradient-to-br from-quiz-sky-light to-white text-[#123041]",
                          "shadow-sm border-[#d3efff]",
                          selected === null
                            ? "opacity-40 cursor-not-allowed"
                            : "hover:shadow-md hover:translate-y-[-1px]"
                        )}
                        aria-label="Next question"
                      >
                        →
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}

            {view === "result" && (
              <AnimatePresence>
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="mt-10 flex flex-col items-center space-y-10 py-6 text-center"
                >
                  <div className="rounded-full bg-white px-7 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-600">
                    Keep learning!
                  </div>

                  <div className="space-y-4">
                    <p className="text-base text-slate-600 md:text-lg">
                      Your final score is
                    </p>
                    <p className="font-display italic text-6xl font-semibold text-transparent md:text-7xl bg-gradient-to-r from-quiz-title-dark via-quiz-title-mid to-quiz-title-light bg-clip-text">
                      {isNaN(scorePercentage) ? 0 : scorePercentage}
                      <span className="ml-1 text-3xl align-top">%</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleRestart}
                    className="rounded-md bg-slate-900 px-10 py-2.5 text-sm font-semibold tracking-wide text-white transition-all hover:bg-black"
                  >
                    Start Again
                  </button>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
