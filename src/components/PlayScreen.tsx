"use client";

import { useEffect, useRef, useMemo } from "react";
import { useGame } from "@/context/GameContext";
import { FLAG_DATA, TIMERS } from "@/lib/flag-data";
import FlagImage from "./FlagImage";

export default function PlayScreen() {
  const { state, dispatch, submitAnswer } = useGame();
  const inputRef = useRef<HTMLInputElement>(null);

  const q = state.questions[state.currentIndex];
  const names = useMemo(() => FLAG_DATA.map((f) => f.name).sort(), []);

  // Focus input in type mode
  useEffect(() => {
    if (state.screen === "play" && state.mode === "type" && state.currentAnswer === null) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [state.screen, state.mode, state.currentIndex, state.currentAnswer]);

  if (!q) return null;

  const correct = q.flag.name;
  const progress = (state.currentIndex / state.questions.length) * 100;
  const timerPct =
    state.timerOn && state.difficulty
      ? (state.timeLeft / TIMERS[state.difficulty]) * 100
      : 0;

  const getOptionStyle = (name: string) => {
    if (!state.currentAnswer) return "none";
    if (name === correct) return "correct";
    if (name === state.selectedOption && state.currentAnswer === "wrong") return "wrong";
    return "dim";
  };

  const optionStyles: Record<string, { bg: string; border: string; text: string }> = {
    none: { bg: "rgba(255,255,255,0.55)", border: "rgba(255,255,255,0.4)", text: "#1c1917" },
    correct: { bg: "rgba(34,197,94,0.15)", border: "#22c55e", text: "#166534" },
    wrong: { bg: "rgba(239,68,68,0.15)", border: "#ef4444", text: "#991b1b" },
    dim: { bg: "rgba(255,255,255,0.3)", border: "rgba(255,255,255,0.2)", text: "#a8a29e" },
  };

  const suggestions = useMemo(() => {
    if (!state.searchText.trim()) return [];
    const lower = state.searchText.toLowerCase();
    return names.filter((n) => n.toLowerCase().includes(lower)).slice(0, 8);
  }, [state.searchText, names]);

  const handleGoHome = () => {
    if (window.confirm("Leave this quiz? Your progress will be lost.")) {
      dispatch({ type: "GO_HOME" });
    }
  };

  const handleNext = () => {
    dispatch({ type: "NEXT_QUESTION" });
  };

  return (
    <div>
      {/* Top bar */}
      <div className="flex justify-between items-center mb-2.5">
        <div className="flex items-center gap-3">
          <button
            onClick={handleGoHome}
            className="text-[13px] text-stone-400 hover:text-stone-600 transition-colors cursor-pointer bg-transparent border-none p-0"
          >
            ← Home
          </button>
          <div className="text-sm font-semibold text-stone-500">
            {state.currentIndex + 1} / {state.questions.length}
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          {state.streak >= 2 && (
            <div className="glass-subtle rounded-full py-0.5 px-2.5 text-orange-700 font-bold text-[13px]">
              🔥 {state.streak}
            </div>
          )}
          <div className="text-xl font-bold">{state.score}</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1 bg-white/40 rounded-sm mb-4 overflow-hidden backdrop-blur-sm">
        <div
          className="h-full bg-stone-900 rounded-sm transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Timer bar */}
      {state.timerOn && (
        <div className="w-full h-1.5 bg-white/40 rounded-[3px] mb-5 overflow-hidden backdrop-blur-sm">
          <div
            className="h-full rounded-[3px] transition-[width] duration-1000 linear"
            style={{
              width: `${timerPct}%`,
              background: state.timeLeft <= 3 ? "#ef4444" : "#1c1917",
            }}
          />
        </div>
      )}

      {/* Flag image in glass card */}
      <div className="text-center mb-6 glass rounded-2xl py-8 px-4">
        <FlagImage
          code={q.flag.code}
          size="lg"
          className="rounded-md shadow-lg"
        />
      </div>

      {/* Answer feedback */}
      {state.currentAnswer && (
        <div
          className={`text-center py-2.5 px-3 rounded-xl mb-3 font-semibold text-sm backdrop-blur-sm ${
            state.currentAnswer === "correct"
              ? "text-green-800"
              : "text-red-800"
          }`}
          style={{
            background: state.currentAnswer === "correct"
              ? "rgba(34,197,94,0.12)"
              : "rgba(239,68,68,0.12)",
            border: `1px solid ${state.currentAnswer === "correct" ? "rgba(34,197,94,0.3)" : "rgba(239,68,68,0.3)"}`,
          }}
        >
          {state.currentAnswer === "correct"
            ? state.streak >= 3
              ? `🔥 ${correct} — ${state.streak} in a row!`
              : `✓ ${correct}`
            : state.currentAnswer === "timeout"
            ? `⏱ Time's up! It was ${correct}`
            : `✗ It was ${correct}`}
        </div>
      )}

      {/* Multiple choice options */}
      {state.mode === "choice" && (
        <div className="flex flex-col gap-2">
          {q.options.map((o, i) => {
            const s = getOptionStyle(o.name);
            const styles = optionStyles[s];
            return (
              <button
                key={i}
                onClick={() => submitAnswer(o.name)}
                disabled={state.currentAnswer !== null}
                className="w-full py-3 px-4 rounded-xl text-[15px] font-medium text-left cursor-pointer transition-all disabled:cursor-default backdrop-blur-sm hover:scale-[1.01]"
                style={{
                  background: styles.bg,
                  border: `2px solid ${styles.border}`,
                  color: styles.text,
                  boxShadow: s === "none" ? "0 2px 16px rgba(0,0,0,0.04)" : "none",
                }}
              >
                {o.name}
              </button>
            );
          })}
        </div>
      )}

      {/* Type & search mode */}
      {state.mode === "type" && !state.currentAnswer && (
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={state.searchText}
            onChange={(e) => dispatch({ type: "SET_SEARCH", text: e.target.value })}
            placeholder="Type the country name..."
            className="w-full py-3 px-4 rounded-xl border border-white/40 text-base outline-none transition-all backdrop-blur-sm focus:border-stone-900 focus:bg-white/70"
            style={{ background: "rgba(255,255,255,0.5)" }}
          />
          {state.dropdownOpen && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 glass-strong rounded-xl z-10 overflow-hidden mt-1">
              {suggestions.map((n) => (
                <button
                  key={n}
                  onClick={() => submitAnswer(n)}
                  className="w-full py-3 px-4 cursor-pointer text-[15px] border-b border-white/20 bg-transparent hover:bg-white/30 text-left transition-colors block border-x-0 border-t-0"
                >
                  {n}
                </button>
              ))}
            </div>
          )}
          {state.searchText.trim() && suggestions.length === 0 && (
            <div className="text-[13px] text-stone-400 mt-2 text-center">No matches</div>
          )}
        </div>
      )}

      {/* Next button */}
      {state.currentAnswer && (
        <button
          onClick={handleNext}
          className="w-full py-3.5 rounded-xl border-none bg-stone-900 text-white text-[15px] font-semibold cursor-pointer mt-3 shadow-lg shadow-stone-900/20 hover:shadow-xl hover:scale-[1.01] transition-all"
        >
          {state.currentIndex + 1 >= state.questions.length ? "See Results" : "Next →"}
        </button>
      )}
    </div>
  );
}
