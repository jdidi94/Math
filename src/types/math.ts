export interface Equation {
  expression: string;
  variables: string[];
  constants: Record<string, number>;
}

export interface GraphData {
  x: number[];
  y: number[];
  label?: string;
}

export interface Exercise {
  id: string;
  question: string;
  answer: string | number;
  type: 'numeric' | 'expression' | 'multiple-choice';
  tolerance?: number;
  hints?: string[];
  commonErrors?: string[];
}

export interface Point {
  x: number;
  y: number;
}

export interface FunctionData {
  f: (x: number) => number;
  domain: [number, number];
  label: string;
  color?: string;
}

