"use client";

// Hands the team's audience words ("parents" or "players", lib/audience.js)
// to the coach's team pages. The team layout sets it once from the team's age
// group; a page reads it with useAudience(). Outside a team (no provider) the
// words are the "parents" ones.
import { createContext, useContext } from "react";
import { audienceWords } from "@/lib/audience";

const AudienceContext = createContext(false);

export function AudienceProvider({ adult, children }) {
  return <AudienceContext.Provider value={!!adult}>{children}</AudienceContext.Provider>;
}

export function useAudience() {
  return audienceWords(useContext(AudienceContext));
}
