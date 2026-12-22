import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Choice } from "../data/packages";

export type Combo = "Yes" | "No";

interface AdmissionState {
  choice: Choice;
  combo: Combo;
  /** Increments every time another section sends the visitor to the form. */
  signal: number;
  setChoice: (choice: Choice) => void;
  setCombo: (combo: Combo) => void;
  goToForm: (preset?: { choice?: Choice; combo?: Combo }) => void;
}

const AdmissionContext = createContext<AdmissionState | null>(null);

export function AdmissionProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<Choice>("");
  const [combo, setCombo] = useState<Combo>("No");
  const [signal, setSignal] = useState(0);

  const goToForm = useCallback((preset?: { choice?: Choice; combo?: Combo }) => {
    if (preset?.choice) setChoice(preset.choice);
    if (preset?.combo) setCombo(preset.combo);
    setSignal((s) => s + 1);
    const section = document.getElementById("admission");
    section?.scrollIntoView({ block: "start" });
    document.getElementById("admission-form")?.focus({ preventScroll: true });
  }, []);

  const value = useMemo(
    () => ({ choice, combo, signal, setChoice, setCombo, goToForm }),
    [choice, combo, signal, goToForm],
  );

  return <AdmissionContext.Provider value={value}>{children}</AdmissionContext.Provider>;
}

export function useAdmission() {
  const context = useContext(AdmissionContext);
  if (!context) throw new Error("useAdmission must be used inside AdmissionProvider");
  return context;
}
