"use client";

import { useState } from "react";
import { useGame } from "@/context/GameContext";
import { savePlayer } from "@/lib/storage";

export default function LoginScreen() {
  const { dispatch } = useGame();
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    savePlayer({ name: trimmed, flagHistory: {} });
    dispatch({ type: "LOGIN", name: trimmed });
  };

  return (
    <div className="mt-20 text-center">
      <div className="text-6xl mb-6">🌍</div>
      <div className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-1.5">
        Flag Quiz
      </div>
      <h1 className="text-3xl font-bold tracking-tight mb-1">Know Your Flags</h1>
      <p className="text-sm text-stone-500 mb-10">
        Train your team for quiz night
      </p>

      <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-4">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold tracking-widest uppercase text-stone-400 mb-2.5 text-left">
            Your Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name..."
            autoFocus
            className="w-full px-4 py-3.5 rounded-xl border border-white/40 bg-white/50 text-base outline-none focus:border-stone-900 focus:bg-white/70 transition-all backdrop-blur-sm"
          />
        </div>
        <button
          type="submit"
          disabled={!name.trim()}
          className="w-full py-3.5 rounded-xl border-none text-base font-semibold cursor-pointer transition-all disabled:cursor-default bg-stone-900 text-white disabled:bg-stone-300/80 disabled:text-stone-400 disabled:backdrop-blur-sm"
        >
          Start Playing
        </button>
      </form>
    </div>
  );
}
