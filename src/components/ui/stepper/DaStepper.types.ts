export interface DaStepperProps {
  steps: string[];
  /** 1-based active step. */
  current: number;
  /** Optional explicit track progress (0–100). */
  progress?: number;
  className?: string;
}
