"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useRef,
  useCallback,
  type ReactNode,
} from "react";
import type {
  Screen,
  GameMode,
  Difficulty,
  Question,
  AnswerRecord,
} from "@/lib/types";
import { TIMERS } from "@/lib/flag-data";
import { generateQuestions } from "@/lib/question-engine";
import { getPlayer, recordAnswer, getFlagHistory } from "@/lib/storage";

interface GameState {
  screen: Screen;
  playerName: string;
  mode: GameMode | null;
  difficulty: Difficulty | null;
  timerOn: boolean;
  questions: Question[];
  currentIndex: number;
  score: number;
  streak: number;
  bestStreak: number;
  currentAnswer: "correct" | "wrong" | "timeout" | null;
  selectedOption: string | null;
  timeLeft: number;
  answers: AnswerRecord[];
  searchText: string;
  dropdownOpen: boolean;
  loaded: boolean;
}

type Action =
  | { type: "INIT"; playerName: string | null }
  | { type: "LOGIN"; name: string }
  | { type: "LOGOUT" }
  | { type: "SET_MODE"; mode: GameMode }
  | { type: "SET_DIFFICULTY"; difficulty: Difficulty }
  | { type: "TOGGLE_TIMER" }
  | { type: "START_QUIZ"; questions: Question[] }
  | { type: "SUBMIT_ANSWER"; name: string; correct: string }
  | { type: "TIMEOUT"; correct: string }
  | { type: "NEXT_QUESTION" }
  | { type: "GO_HOME" }
  | { type: "GO_RECAP" }
  | { type: "GO_RESULTS" }
  | { type: "TICK" }
  | { type: "SET_SEARCH"; text: string }
  | { type: "SET_DROPDOWN"; open: boolean };

const initialState: GameState = {
  screen: "login",
  playerName: "",
  mode: null,
  difficulty: null,
  timerOn: false,
  questions: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  currentAnswer: null,
  selectedOption: null,
  timeLeft: 0,
  answers: [],
  searchText: "",
  dropdownOpen: false,
  loaded: false,
};

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "INIT":
      return {
        ...state,
        loaded: true,
        playerName: action.playerName || "",
        screen: action.playerName ? "home" : "login",
      };
    case "LOGIN":
      return { ...state, playerName: action.name, screen: "home" };
    case "LOGOUT":
      return { ...initialState, loaded: true };
    case "SET_MODE":
      return { ...state, mode: action.mode };
    case "SET_DIFFICULTY":
      return { ...state, difficulty: action.difficulty };
    case "TOGGLE_TIMER":
      return { ...state, timerOn: !state.timerOn };
    case "START_QUIZ":
      return {
        ...state,
        screen: "play",
        questions: action.questions,
        currentIndex: 0,
        score: 0,
        streak: 0,
        bestStreak: 0,
        currentAnswer: null,
        selectedOption: null,
        timeLeft: state.timerOn && state.difficulty ? TIMERS[state.difficulty] : 0,
        answers: [],
        searchText: "",
        dropdownOpen: false,
      };
    case "SUBMIT_ANSWER": {
      const isCorrect = action.name === action.correct;
      const newStreak = isCorrect ? state.streak + 1 : 0;
      const newBest = Math.max(state.bestStreak, newStreak);
      const record: AnswerRecord = {
        flag: state.questions[state.currentIndex].flag,
        playerAnswer: action.name,
        correct: isCorrect,
      };
      return {
        ...state,
        currentAnswer: isCorrect ? "correct" : "wrong",
        selectedOption: action.name,
        score: state.score + (isCorrect ? 1 : 0),
        streak: newStreak,
        bestStreak: newBest,
        answers: [...state.answers, record],
        dropdownOpen: false,
      };
    }
    case "TIMEOUT": {
      const record: AnswerRecord = {
        flag: state.questions[state.currentIndex].flag,
        playerAnswer: null,
        correct: false,
      };
      return {
        ...state,
        currentAnswer: "timeout",
        selectedOption: null,
        streak: 0,
        answers: [...state.answers, record],
        timeLeft: 0,
      };
    }
    case "NEXT_QUESTION": {
      if (state.currentIndex + 1 >= state.questions.length) {
        return { ...state, screen: "results" };
      }
      return {
        ...state,
        currentIndex: state.currentIndex + 1,
        currentAnswer: null,
        selectedOption: null,
        searchText: "",
        dropdownOpen: false,
        timeLeft: state.timerOn && state.difficulty ? TIMERS[state.difficulty] : 0,
      };
    }
    case "GO_HOME":
      return {
        ...state,
        screen: "home",
        questions: [],
        answers: [],
        currentIndex: 0,
      };
    case "GO_RECAP":
      return { ...state, screen: "recap" };
    case "GO_RESULTS":
      return { ...state, screen: "results" };
    case "TICK":
      return { ...state, timeLeft: Math.max(0, state.timeLeft - 1) };
    case "SET_SEARCH":
      return {
        ...state,
        searchText: action.text,
        dropdownOpen: action.text.trim().length > 0,
      };
    case "SET_DROPDOWN":
      return { ...state, dropdownOpen: action.open };
    default:
      return state;
  }
}

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<Action>;
  startQuiz: () => void;
  submitAnswer: (name: string) => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Load player from localStorage on mount
  useEffect(() => {
    const player = getPlayer();
    dispatch({ type: "INIT", playerName: player?.name || null });
  }, []);

  // Timer effect
  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (state.screen !== "play" || !state.timerOn || state.currentAnswer !== null) {
      return;
    }

    timerRef.current = setInterval(() => {
      dispatch({ type: "TICK" });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.screen, state.timerOn, state.currentIndex, state.currentAnswer]);

  // Handle timeout when timer reaches 0
  useEffect(() => {
    if (
      state.screen === "play" &&
      state.timerOn &&
      state.timeLeft <= 0 &&
      state.currentAnswer === null &&
      state.questions.length > 0
    ) {
      const correct = state.questions[state.currentIndex].flag.name;
      dispatch({ type: "TIMEOUT", correct });
      recordAnswer(state.playerName, state.questions[state.currentIndex].flag.code, false);
    }
  }, [state.timeLeft, state.screen, state.timerOn, state.currentAnswer, state.questions, state.currentIndex, state.playerName]);

  const startQuiz = useCallback(() => {
    if (!state.difficulty) return;
    const history = getFlagHistory();
    const questions = generateQuestions(state.difficulty, history);
    dispatch({ type: "START_QUIZ", questions });
  }, [state.difficulty]);

  const submitAnswer = useCallback(
    (name: string) => {
      if (state.currentAnswer !== null || state.questions.length === 0) return;
      const correct = state.questions[state.currentIndex].flag.name;
      dispatch({ type: "SUBMIT_ANSWER", name, correct });
      recordAnswer(
        state.playerName,
        state.questions[state.currentIndex].flag.code,
        name === correct
      );
    },
    [state.currentAnswer, state.questions, state.currentIndex, state.playerName]
  );

  return (
    <GameContext.Provider value={{ state, dispatch, startQuiz, submitAnswer }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
