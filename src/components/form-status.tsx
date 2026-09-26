import type { SubmissionState } from "../lib/submission-machine";

const stateCopy: Record<SubmissionState, string> = {
  IDLE: "READY FOR INPUT",
  VALIDATING: "CHECKING INPUT",
  SUBMITTING: "TRANSMITTING",
  SUCCESS: "SIGNAL RECEIVED",
  ERROR: "TRANSMISSION FAILED",
};

export function FormStatus({ state, message }: { state: SubmissionState; message: string }) {
  return (
    <div className="flex min-h-12 flex-col justify-center border border-border bg-background px-4 py-3 font-mono text-[9px] sm:flex-row sm:items-center sm:justify-between">
      <span>STATE / {state}</span>
      <span className={state === "ERROR" ? "mt-2 text-coral sm:mt-0" : "mt-2 text-muted-foreground sm:mt-0"} role="status" aria-live="polite">
        {message || stateCopy[state]}
      </span>
    </div>
  );
}