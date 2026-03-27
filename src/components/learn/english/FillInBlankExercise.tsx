"use client";

import * as React from "react";
import { FillInBlank } from "@/data/english-dev";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface FillInBlankExerciseProps {
  exercises: FillInBlank[];
  topicId: string;
  onComplete?: (score: number) => void;
}

export function FillInBlankExercise({
  exercises,
  topicId,
  onComplete,
}: FillInBlankExerciseProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [showResult, setShowResult] = React.useState(false);
  const [selectedAnswer, setSelectedAnswer] = React.useState<string | null>(
    null,
  );
  const [isCorrect, setIsCorrect] = React.useState<boolean | null>(null);

  // Shuffle options on mount/index change
  const [options, setOptions] = React.useState<string[]>([]);

  React.useEffect(() => {
    if (currentIndex < exercises.length) {
      const current = exercises[currentIndex];
      const allOptions = [...current.options, current.answer].sort(
        () => Math.random() - 0.5,
      );
      setOptions(allOptions);
      setSelectedAnswer(null);
      setIsCorrect(null);
    }
  }, [currentIndex, exercises]);

  const handleSelect = (option: string) => {
    if (selectedAnswer !== null) return; // prevent multiple clicks

    setSelectedAnswer(option);
    const correct = option === exercises[currentIndex].answer;
    setIsCorrect(correct);

    if (correct) {
      setScore((s) => s + 1);
    }

    setTimeout(() => {
      if (currentIndex < exercises.length - 1) {
        setCurrentIndex((c) => c + 1);
      } else {
        setShowResult(true);
        onComplete?.(score + (correct ? 1 : 0));
      }
    }, 1500);
  };

  const reset = () => {
    setCurrentIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  if (showResult) {
    const percentage = Math.round((score / exercises.length) * 100);
    return (
      <Card className="p-8 flex flex-col items-center justify-center text-center gap-6 animate-in fade-in zoom-in-95">
        <div className="w-20 h-20 rounded-full bg-[var(--color-surface-2)] flex items-center justify-center border-4 border-[var(--color-primary)]">
          <span className="text-2xl font-black text-[var(--color-primary)]">
            {percentage}%
          </span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-[var(--color-text)]">
            Exercise Complete!
          </h3>
          <p className="text-muted-foreground mt-2">
            You got {score} out of {exercises.length} correct.
          </p>
        </div>
        <Button
          onClick={reset}
          variant="default"
          className="w-full sm:w-auto mt-4 text-[var(--bg)]">
          Intentar de nuevo
        </Button>
      </Card>
    );
  }

  const current = exercises[currentIndex];
  if (!current) return null;

  // Split sentence by ___ to insert a blank span
  const parts = current.sentence.split("_____");

  return (
    <Card className="p-6 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          Question {currentIndex + 1} of {exercises.length}
        </span>
        <span className="text-sm font-mono font-bold text-[var(--color-primary)]">
          Score: {score}
        </span>
      </div>

      <Progress
        value={(currentIndex / exercises.length) * 100}
        className="h-2"
        color="var(--color-primary)"
      />

      <div className="my-6">
        <p className="text-xl leading-relaxed font-medium text-[var(--color-text)]">
          {parts[0]}
          <span
            className={cn(
              "inline-block min-w-[100px] border-b-2 text-center px-4 font-bold mx-2 transition-colors",
              selectedAnswer === null
                ? "border-[var(--color-border-2)] text-transparent"
                : isCorrect
                  ? "border-[var(--color-primary)] text-[var(--color-primary)]"
                  : "border-[var(--color-danger)] text-[var(--color-danger)]",
            )}>
            {selectedAnswer || "_____"}
          </span>
          {parts[1]}
        </p>

        {current.hint && (
          <div className="flex items-center gap-2 mt-4 text-sm text-[var(--color-text-2)] bg-[var(--color-surface-2)] p-2 rounded-md w-fit">
            <HelpCircle className="w-4 h-4 text-[var(--color-warning)]" />
            <span>Hint: {current.hint}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((option) => {
          let btnVariant: "default" | "outline" | "destructive" | "secondary" =
            "outline";
          let Icon = null;

          if (selectedAnswer !== null) {
            if (option === current.answer) {
              btnVariant = "default"; // correct answer always lights up
              Icon = CheckCircle2;
            } else if (option === selectedAnswer && !isCorrect) {
              btnVariant = "destructive"; // wrong answer selected lights up red
              Icon = XCircle;
            } else {
              btnVariant = "secondary"; // others dim
            }
          }

          return (
            <Button
              key={option}
              variant={btnVariant}
              onClick={() => handleSelect(option)}
              disabled={selectedAnswer !== null}
              className={cn(
                "h-auto py-4 text-base justify-start transition-all",
                btnVariant === "default" &&
                  "bg-[var(--color-primary)]/20 text-[var(--color-primary)] border-[var(--color-primary)]/50 border",
                btnVariant === "destructive" &&
                  "bg-[var(--color-danger)]/20 text-[var(--color-danger)] border-[var(--color-danger)]/50 border",
              )}>
              <div className="flex items-center gap-3 w-full">
                <div className="flex-1 text-left">{option}</div>
                {Icon && <Icon className="w-5 h-5 shrink-0" />}
              </div>
            </Button>
          );
        })}
      </div>
    </Card>
  );
}
