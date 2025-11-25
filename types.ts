export interface SoulmateMatch {
  rank: number;
  matchTitle: string;
  matchZodiac: string;
  analysis: string;
  compatibilityScore: string;
}

export interface MatchResult {
  userZodiac: string;
  matches: SoulmateMatch[];
}

export interface MatchRequest {
  birthDate: string;
  description: string;
}