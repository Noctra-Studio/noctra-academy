"use client";

import * as React from "react";
import { VocabWord } from "@/data/english-dev";
import { VocabCard } from "./VocabCard";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface VocabGridProps {
  words: VocabWord[];
  topicId: string;
}

export function VocabGrid({ words, topicId }: VocabGridProps) {
  const [filter, setFilter] = React.useState<string>("all");
  const [wordStatus, setWordStatus] = React.useState<
    Record<string, "known" | "learning">
  >({});

  const categories = [
    "all",
    ...Array.from(new Set(words.map((w) => w.category))),
  ];

  const filteredWords =
    filter === "all" ? words : words.filter((w) => w.category === filter);

  const knownCount = Object.values(wordStatus).filter(
    (s) => s === "known",
  ).length;
  const progressPercent = Math.round((knownCount / words.length) * 100) || 0;

  const handleStatusChange = (word: string, status: "known" | "learning") => {
    setWordStatus((prev) => ({ ...prev, [word]: status }));
    // Here we could sync with Supabase `topic_notes` as metadata of flashcards
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[var(--color-surface-2)] p-4 rounded-lg border border-[var(--color-border-2)]">
        <div className="flex-1 w-full flex flex-col gap-2">
          <div className="flex items-center justify-between w-full">
            <span className="text-sm font-semibold text-[var(--color-text)]">
              Mastery: {knownCount} of {words.length} words
            </span>
            <span className="text-sm text-[var(--color-primary)] font-mono font-bold">
              {progressPercent}%
            </span>
          </div>
          <Progress value={progressPercent} color="var(--color-primary)" />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="outline-none">
              <Badge
                variant={filter === cat ? "default" : "outline"}
                className="capitalize cursor-pointer transition-colors">
                {cat}
              </Badge>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWords.map((word) => (
          <VocabCard
            key={word.word}
            word={word}
            status={wordStatus[word.word]}
            onStatusChange={(status) => handleStatusChange(word.word, status)}
          />
        ))}
      </div>
    </div>
  );
}
