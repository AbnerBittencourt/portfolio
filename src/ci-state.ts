import type { CiState } from "./content";

const ORDER: CiState[] = ["passed", "running", "failed"];

export function worstState(states: CiState[]): CiState {
  return ORDER[Math.max(0, ...states.map((state) => ORDER.indexOf(state)))] ?? "passed";
}

export function nextState(state: CiState): CiState {
  return ORDER[(ORDER.indexOf(state) + 1) % ORDER.length] ?? "passed";
}
