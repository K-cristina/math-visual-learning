import type { Analysis, GraphGeometry } from "./quadratic.js";

export type StageStatus = "success" | "needs_clarification" | "unsupported" | "failed";
export interface ProblemSubmission {
  submission_id: string;
  input_kind: "text";
  text: string;
  locale: string;
  declared_topic: string | null;
  submitted_at: string;
}
export interface StageIssue {
  code: string;
  message: string;
  severity: "info" | "warning" | "error";
}
export interface ProvenanceRecord {
  kind: "text_span";
  start: number;
  end: number;
  text: string;
}
export interface StageResult<T> {
  status: StageStatus;
  submission_id: string;
  problem_version: number;
  data: T | null;
  uncertainty: string[];
  issues: StageIssue[];
  provenance: ProvenanceRecord[];
}
export interface QuadraticReasoningData {
  original_problem: string;
  normalized_expression: string;
  target: string;
  interpretation: {
    givens: string[];
    requested: string;
    conditions: string[];
    assumptions: string[];
  };
  structure: string[];
  strategy: { name: string; cue: string; rationale: string; conditions: string[] };
  reasoning_steps: Array<{ id: string; statement: string; justification: string }>;
  conclusion: {
    vertex: { x: number; y: number };
    axis: string;
    opening: "up" | "down";
    extremum: { kind: "minimum" | "maximum"; value: number };
    range: string;
    discriminant: number;
    roots: number[] | null;
    root_summary: string;
  };
  analysis: Analysis;
  graph: GraphGeometry;
  review_status: "draft";
  engine: string;
  limitations: string[];
}
