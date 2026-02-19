"use client";

import { GameProvider, useGame } from "@/context/GameContext";
import LoginScreen from "@/components/LoginScreen";
import HomeScreen from "@/components/HomeScreen";
import PlayScreen from "@/components/PlayScreen";
import ResultsScreen from "@/components/ResultsScreen";
import RecapScreen from "@/components/RecapScreen";

function ScreenRouter() {
  const { state } = useGame();

  if (!state.loaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-stone-400 text-sm">Loading...</div>
      </div>
    );
  }

  switch (state.screen) {
    case "login":
      return <LoginScreen />;
    case "home":
      return <HomeScreen />;
    case "play":
      return <PlayScreen />;
    case "results":
      return <ResultsScreen />;
    case "recap":
      return <RecapScreen />;
    default:
      return null;
  }
}

export default function Page() {
  return (
    <GameProvider>
      <div className="min-h-screen bg-stone-50 flex flex-col items-center font-sans relative overflow-hidden">
        {/* Gradient blobs for glassmorphism backdrop */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full opacity-50" style={{ background: "radial-gradient(circle, #c4b5fd 0%, transparent 65%)" }} />
          <div className="absolute top-1/4 -right-16 w-[420px] h-[420px] rounded-full opacity-40" style={{ background: "radial-gradient(circle, #6ee7b7 0%, transparent 65%)" }} />
          <div className="absolute -bottom-20 left-1/4 w-[500px] h-[500px] rounded-full opacity-35" style={{ background: "radial-gradient(circle, #fdba74 0%, transparent 65%)" }} />
          <div className="absolute top-1/2 right-1/4 w-[350px] h-[350px] rounded-full opacity-35" style={{ background: "radial-gradient(circle, #7dd3fc 0%, transparent 65%)" }} />
        </div>
        <div className="w-full max-w-[480px] px-5 py-6 relative z-0">
          <ScreenRouter />
        </div>
      </div>
    </GameProvider>
  );
}
