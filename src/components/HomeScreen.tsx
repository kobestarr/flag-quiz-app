"use client";

import { useGame } from "@/context/GameContext";
import { DIFFICULTY_CONFIG, TIMERS, getPool } from "@/lib/flag-data";
import { clearPlayer } from "@/lib/storage";
import { Difficulty, GameMode } from "@/lib/types";

const MODES: { key: GameMode; icon: string; bg: string; title: string; desc: string }[] = [
  { key: "choice", icon: "🅰️", bg: "bg-green-50/60", title: "Multiple Choice", desc: "Pick from four options" },
  { key: "type", icon: "⌨️", bg: "bg-blue-50/60", title: "Type & Search", desc: "Type the name with autocomplete" },
];

export default function HomeScreen() {
  const { state, dispatch, startQuiz } = useGame();

  const canStart = state.mode && state.difficulty;
  const missing: string[] = [];
  if (!state.mode) missing.push("game mode");
  if (!state.difficulty) missing.push("difficulty");

  const handleLogout = () => {
    clearPlayer();
    dispatch({ type: "LOGOUT" });
  };

  return (
    <div>
      {/* Header */}
      <div className="mt-8 mb-8 text-center">
        <div className="text-[13px] font-semibold tracking-[0.12em] uppercase text-stone-400 mb-1.5">
          Flag Quiz
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Know Your Flags</h1>
        <p className="text-sm text-stone-500 mt-1">
          Hi, {state.playerName}!{" "}
          <button
            onClick={handleLogout}
            className="underline text-stone-400 hover:text-stone-600 transition-colors"
          >
            Switch player
          </button>
        </p>
      </div>

      {/* Game Mode */}
      <div className="text-[11px] font-semibold tracking-[0.1em] uppercase text-stone-400 mb-2.5">
        Game Mode
      </div>
      {MODES.map((m) => {
        const selected = state.mode === m.key;
        return (
          <button
            key={m.key}
            onClick={() => dispatch({ type: "SET_MODE", mode: m.key })}
            className={`w-full glass rounded-2xl p-3.5 px-4 mb-2.5 cursor-pointer flex items-center gap-3.5 text-left transition-all hover:scale-[1.01] ${!selected ? "pulse-border" : ""}`}
            style={selected ? {
              borderWidth: 2,
              borderColor: "#1c1917",
              background: "rgba(255,255,255,0.65)",
            } : undefined}
          >
            <div
              className={`w-[42px] h-[42px] rounded-[10px] ${m.bg} flex items-center justify-center text-lg shrink-0 backdrop-blur-sm`}
            >
              {m.icon}
            </div>
            <div>
              <div className="text-[15px] font-semibold">{m.title}</div>
              <div className="text-[13px] text-stone-500">{m.desc}</div>
            </div>
          </button>
        );
      })}

      {/* Difficulty */}
      <div className="text-[11px] font-semibold tracking-[0.1em] uppercase text-stone-400 mb-2.5 mt-4">
        Difficulty
      </div>
      <div className="flex gap-2 mb-4">
        {(Object.entries(DIFFICULTY_CONFIG) as [Difficulty, typeof DIFFICULTY_CONFIG.easy][]).map(
          ([key, config]) => (
            <button
              key={key}
              onClick={() => dispatch({ type: "SET_DIFFICULTY", difficulty: key })}
              className={`flex-1 py-2.5 px-2 rounded-full cursor-pointer font-semibold text-[13px] text-center transition-all glass-subtle hover:scale-[1.02] ${state.difficulty !== key ? "pulse-border" : ""}`}
              style={{
                borderColor: state.difficulty === key ? config.color : "rgba(255,255,255,0.3)",
                borderWidth: state.difficulty === key ? 2 : 1,
                background: state.difficulty === key ? `${config.color}20` : "rgba(255,255,255,0.35)",
                color: state.difficulty === key ? config.color : "#57534e",
              }}
            >
              <div>{config.label}</div>
              <div className="text-[10px] font-normal opacity-70 mt-0.5">{config.desc}</div>
            </button>
          )
        )}
      </div>

      {/* Timer Toggle */}
      <div className="text-[11px] font-semibold tracking-[0.1em] uppercase text-stone-400 mb-2.5">
        Options
      </div>
      <div className="flex justify-between items-center glass rounded-2xl p-3.5 px-4 mb-4">
        <div>
          <div className="text-[15px] font-semibold">Timer</div>
          <div className="text-[13px] text-stone-500">
            {state.difficulty ? `${TIMERS[state.difficulty]}s per question` : "Adds time pressure"}
          </div>
        </div>
        <button
          onClick={() => dispatch({ type: "TOGGLE_TIMER" })}
          className="w-12 h-7 rounded-[14px] relative cursor-pointer shrink-0 transition-colors border-none"
          style={{ background: state.timerOn ? "#22c55e" : "#d6d3d1" }}
        >
          <div
            className="w-[22px] h-[22px] rounded-full bg-white absolute top-[3px] shadow-sm transition-[left] duration-200"
            style={{ left: state.timerOn ? 23 : 3 }}
          />
        </button>
      </div>

      {/* Validation message */}
      {missing.length > 0 && (
        <div className="glass-subtle rounded-xl py-2.5 px-4 mb-3 text-center">
          <span className="text-[13px] text-stone-600 font-medium">
            Select {missing.join(" and ")} to start
          </span>
        </div>
      )}

      {/* Start Button */}
      <button
        disabled={!canStart}
        onClick={() => canStart && startQuiz()}
        className="w-full py-4 rounded-2xl border-none text-[15px] font-semibold cursor-pointer transition-all disabled:cursor-default bg-stone-900 text-white disabled:bg-stone-300/60 disabled:text-stone-400 disabled:backdrop-blur-sm shadow-lg shadow-stone-900/20 hover:shadow-xl hover:shadow-stone-900/30 hover:scale-[1.01]"
      >
        Start Quiz — 20 Questions
      </button>
      {state.difficulty && (
        <div className="text-xs text-stone-400 mt-2.5 text-center">
          {getPool(state.difficulty).length} flags in pool
        </div>
      )}
    </div>
  );
}
