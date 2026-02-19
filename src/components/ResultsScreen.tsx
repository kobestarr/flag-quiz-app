"use client";

import { useGame } from "@/context/GameContext";
import { DIFFICULTY_CONFIG } from "@/lib/flag-data";

export default function ResultsScreen() {
  const { state, dispatch, startQuiz } = useGame();

  const pct = Math.round((state.score / state.questions.length) * 100);
  const emoji = pct >= 90 ? "🏆" : pct >= 70 ? "🎉" : pct >= 50 ? "👍" : "💪";
  const message =
    pct >= 90 ? "Outstanding!" : pct >= 70 ? "Great effort!" : pct >= 50 ? "Not bad!" : "Keep practising!";

  const wrongCount = state.answers.filter((a) => !a.correct).length;

  return (
    <div className="text-center mt-12">
      <div className="text-6xl mb-2">{emoji}</div>
      <h1 className="text-3xl font-bold tracking-tight mb-1">{message}</h1>
      <p className="text-sm text-stone-500 mb-7">
        {state.difficulty && DIFFICULTY_CONFIG[state.difficulty].label} ·{" "}
        {state.mode === "choice" ? "Multiple Choice" : "Type & Search"}
        {state.timerOn ? " · Timed" : ""}
      </p>

      {/* Stats card */}
      <div className="glass-strong rounded-2xl py-6 px-4 mb-6 flex justify-around">
        {[
          [`${state.score}/${state.questions.length}`, "Correct"],
          [`${pct}%`, "Accuracy"],
          [`🔥 ${state.bestStreak}`, "Best Streak"],
        ].map(([value, label]) => (
          <div key={label} className="text-center flex-1">
            <div className="text-3xl font-bold">{value}</div>
            <div className="text-[11px] text-stone-500 font-medium uppercase tracking-wide">
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Action buttons */}
      {wrongCount > 0 && (
        <button
          onClick={() => dispatch({ type: "GO_RECAP" })}
          className="w-full py-3.5 rounded-xl text-[15px] font-semibold cursor-pointer mb-2 backdrop-blur-sm transition-all hover:scale-[1.01]"
          style={{
            background: "rgba(239,68,68,0.1)",
            border: "2px solid rgba(239,68,68,0.3)",
            color: "#991b1b",
          }}
        >
          Review Wrong Answers ({wrongCount})
        </button>
      )}
      <button
        onClick={() => startQuiz()}
        className="w-full py-3.5 rounded-xl border-none bg-stone-900 text-white text-[15px] font-semibold cursor-pointer shadow-lg shadow-stone-900/20 hover:shadow-xl hover:scale-[1.01] transition-all"
      >
        Play Again
      </button>
      <button
        onClick={() => dispatch({ type: "GO_HOME" })}
        className="w-full py-3.5 rounded-xl text-stone-900 text-[15px] font-semibold cursor-pointer mt-2 glass hover:scale-[1.01] transition-all"
      >
        Change Settings
      </button>
    </div>
  );
}
