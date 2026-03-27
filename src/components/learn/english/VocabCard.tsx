"use client";

import * as React from "react";
import { Volume2, CheckCircle2, RotateCw } from "lucide-react";

import { cn } from "@/lib/utils";
import { VocabWord } from "@/data/english-dev";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface VocabCardProps {
  word: VocabWord;
  status?: "known" | "learning";
  onStatusChange?: (status: "known" | "learning") => void;
}

export function VocabCard({ word, status, onStatusChange }: VocabCardProps) {
  const [isFlipped, setIsFlipped] = React.useState(false);

  const speakWord = (e: React.MouseEvent) => {
    e.stopPropagation();
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(word.word);
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const categoryColor = {
    verb: "var(--color-primary)",
    noun: "var(--color-web)",
    adjective: "var(--color-warning)",
    phrase: "var(--color-ai)",
    acronym: "var(--color-python)",
  }[word.category];

  return (
    <div
      className="group relative h-[320px] w-full [perspective:1000px] cursor-pointer"
      onClick={() => setIsFlipped(!isFlipped)}>
      <div
        className={cn(
          "relative h-full w-full transition-all duration-500 [transform-style:preserve-3d]",
          isFlipped ? "[transform:rotateY(180deg)]" : "",
        )}>
        {/* Front */}
        <Card className="absolute inset-0 flex flex-col items-center justify-center p-6 [backface-visibility:hidden] hover:border-[var(--color-border-2)] text-center gap-4">
          <Badge
            variant="outline"
            className="absolute top-4 right-4 capitalize"
            style={{ color: categoryColor, borderColor: `${categoryColor}40` }}>
            {word.category}
          </Badge>

          <div className="flex flex-col items-center gap-2">
            <h3 className="text-3xl font-black text-[var(--color-text)] tracking-tight">
              {word.word}
            </h3>
            <span className="font-mono text-sm text-[var(--color-text-2)] bg-[var(--color-surface-2)] px-2 py-1 rounded-md">
              /{word.pronunciation}/
            </span>
          </div>

          <button
            onClick={speakWord}
            className="absolute bottom-6 p-3 rounded-full bg-[var(--color-surface-2)] hover:bg-[var(--color-surface-3)] text-[var(--color-text-2)] hover:text-[var(--color-text)] transition-colors"
            title="Listen pronunciation">
            <Volume2 className="w-5 h-5" />
          </button>
        </Card>

        {/* Back */}
        <Card className="absolute inset-0 flex flex-col justify-between p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] border-[var(--color-primary)]/20 bg-[var(--color-surface)]">
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--color-primary)] mb-1">
                ESPAÑOL
              </p>
              <p className="font-medium text-[var(--color-text)]">
                {word.definition}
              </p>
            </div>

            <div className="h-px w-full bg-[var(--color-border)]" />

            <div>
              <p className="text-sm font-semibold text-[var(--color-text-2)] mb-1">
                ENGLISH
              </p>
              <p className="text-sm text-[var(--color-text-2)]">
                {word.definitionEn}
              </p>
            </div>

            <div className="mt-2 p-3 bg-[var(--color-surface-2)] rounded-md border border-[var(--color-border-2)]">
              <p className="text-sm italic text-[var(--color-text)]">
                \"{word.exampleSentence}"quot;{word.exampleSentence}\"{word.exampleSentence}"quot;
              </p>
            </div>
          </div>

          <div
            className="grid grid-cols-2 gap-2 mt-4"
            onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => onStatusChange?.("known")}
              className={cn(
                "flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-colors",
                status === "known"
                  ? "bg-[var(--color-primary)]/20 text-[var(--color-primary)]"
                  : "bg-[var(--color-surface-2)] text-[var(--color-text-2)] hover:bg-[var(--color-surface-3)] hover:text-[var(--color-text)]",
              )}>
              <CheckCircle2 className="w-4 h-4" /> Ya lo sé
            </button>
            <button
              onClick={() => onStatusChange?.("learning")}
              className={cn(
                "flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-colors",
                status === "learning"
                  ? "bg-[var(--color-warning)]/20 text-[var(--color-warning)]"
                  : "bg-[var(--color-surface-2)] text-[var(--color-text-2)] hover:bg-[var(--color-surface-3)] hover:text-[var(--color-text)]",
              )}>
              <RotateCw className="w-4 h-4" /> Practicar
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
