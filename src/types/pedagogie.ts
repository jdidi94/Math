import React from 'react';

export type ExplanationLevel = 'simple' | 'advanced';

export interface Explanation {
  simple: React.ReactNode;
  advanced: React.ReactNode;
}

export interface CommonError {
  id: string;
  chapter: string;
  concept: string;
  error: string;
  explanation: string;
  correctApproach: string;
}

export interface ErrorFeedback {
  isCorrect: boolean;
  message: string;
  hint?: string;
  commonError?: CommonError;
}

