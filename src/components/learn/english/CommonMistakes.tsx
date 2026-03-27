import * as React from "react";
import { Card } from "@/components/ui/card";
import { AlertCircle, CheckCircle2 } from "lucide-react";

interface CommonMistakesProps {
  mistakes: {
    wrong: string;
    correct: string;
    explanation: string;
  }[];
}

export function CommonMistakes({ mistakes }: CommonMistakesProps) {
  if (!mistakes || mistakes.length === 0) return null;

  return (
    <div className="flex flex-col gap-4 w-full">
      <h3 className="text-lg font-bold text-[var(--color-text)] flex items-center gap-2">
        <span>⚠️</span> Common Mistakes (Spanglish)
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mistakes.map((mistake, idx) => (
          <Card
            key={idx}
            className="overflow-hidden p-0 flex flex-col h-full border-[var(--color-border-2)]">
            <div className="flex-1 p-5 flex flex-col gap-4">
              <div className="flex items-start gap-3 p-3 rounded-md bg-[var(--color-danger)]/10 border border-[var(--color-danger)]/20">
                <AlertCircle className="w-5 h-5 text-[var(--color-danger)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-[var(--color-danger)] uppercase tracking-wider mb-1">
                    Lo que decimos
                  </p>
                  <p className="font-mono text-sm text-[var(--color-text)]">
                    \"{mistake.wrong}"quot;{mistake.wrong}\"{mistake.wrong}"quot;
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-md bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20">
                <CheckCircle2 className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-wider mb-1">
                    Lo correcto
                  </p>
                  <p className="font-mono text-sm font-bold text-[var(--color-text)]">
                    \"{mistake.correct}"quot;{mistake.correct}\"{mistake.correct}"quot;
                  </p>
                </div>
              </div>
            </div>
            <div className="px-5 py-3 bg-[var(--color-surface-2)] border-t border-[var(--color-border-2)] mt-auto">
              <p className="text-sm text-[var(--color-text-2)]">
                {mistake.explanation}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
