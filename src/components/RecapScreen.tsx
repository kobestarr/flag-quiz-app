"use client";

import { useGame } from "@/context/GameContext";
import FlagImage from "./FlagImage";

export default function RecapScreen() {
  const { state, dispatch, startQuiz } = useGame();

  const wrongAnswers = state.answers.filter((a) => !a.correct);

  return (
    <div>
      <div className="mt-4 mb-6">
        <button
          onClick={() => dispatch({ type: "GO_RESULTS" })}
          className="text-[13px] text-stone-400 hover:text-stone-600 transition-colors cursor-pointer bg-transparent border-none p-0 mb-4"
        >
          ← Back to Results
        </button>
        <h1 className="text-2xl font-bold tracking-tight">Review Wrong Answers</h1>
        <p className="text-sm text-stone-500 mt-1">
          {wrongAnswers.length} flag{wrongAnswers.length !== 1 ? "s" : ""} to study
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {wrongAnswers.map((answer, i) => (
          <div
            key={i}
            className="glass rounded-xl p-4 flex items-center gap-4"
          >
            <div className="shrink-0">
              <FlagImage code={answer.flag.code} size="md" className="rounded shadow-sm" />
            </div>
            <div className="min-w-0">
              <div className="text-[15px] font-semibold">{answer.flag.name}</div>
              <div className="text-[13px] text-stone-500 mt-0.5">
                {answer.playerAnswer === null ? (
                  <span className="text-stone-400">Timed out</span>
                ) : (
                  <>
                    Your answer:{" "}
                    <span className="text-red-500 font-medium">{answer.playerAnswer}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-2">
        <button
          onClick={() => startQuiz()}
          className="w-full py-3.5 rounded-xl border-none bg-stone-900 text-white text-[15px] font-semibold cursor-pointer shadow-lg shadow-stone-900/20 hover:shadow-xl hover:scale-[1.01] transition-all"
        >
          Play Again
        </button>
        <button
          onClick={() => dispatch({ type: "GO_HOME" })}
          className="w-full py-3.5 rounded-xl text-stone-900 text-[15px] font-semibold cursor-pointer glass hover:scale-[1.01] transition-all"
        >
          Change Settings
        </button>
      </div>
    </div>
  );
}
