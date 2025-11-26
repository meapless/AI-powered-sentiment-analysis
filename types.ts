export interface TrustAnalysisResult {
  trust_score: number;
  summary: string;
}

export interface SearchState {
  status: 'idle' | 'loading' | 'success' | 'error';
  data: TrustAnalysisResult | null;
  errorMessage: string | null;
}