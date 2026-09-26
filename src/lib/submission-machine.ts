import { useState } from "react";

export type SubmissionState = "IDLE" | "VALIDATING" | "SUBMITTING" | "SUCCESS" | "ERROR";

export function useSubmissionMachine() {
  const [state, setState] = useState<SubmissionState>("IDLE");
  const [message, setMessage] = useState("");

  return {
    state,
    message,
    validating() {
      setMessage("");
      setState("VALIDATING");
    },
    submitting() {
      setState("SUBMITTING");
    },
    success(messageText: string) {
      setMessage(messageText);
      setState("SUCCESS");
    },
    error(messageText: string) {
      setMessage(messageText);
      setState("ERROR");
    },
    reset() {
      setMessage("");
      setState("IDLE");
    },
  };
}