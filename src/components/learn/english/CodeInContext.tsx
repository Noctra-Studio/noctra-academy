import * as React from "react";
import { VocabWord } from "@/data/english-dev";
import { Laptop } from "lucide-react";

interface CodeInContextProps {
  code: string;
  vocabulary: VocabWord[];
}

export function CodeInContext({ code, vocabulary }: CodeInContextProps) {
  // Sort vocabulary by descending length to avoid subset matching bugs (e.g. "deploy" inside "deployment")
  const sortedVocab = [...vocabulary].sort(
    (a, b) => b.word.length - a.word.length,
  );

  // A very basic regex tokenization for simple syntax highlighting without dependencies
  // We match JS/TS-like syntax
  const tokenize = (source: string) => {
    // Regex for basic syntax
    const keywords =
      /\b(function|const|let|var|if|else|return|class|new|import|export|await|async|try|catch)\b/g;
    const strings = /("[^"]*"|'[^']*'|`[^`]*`)/g;
    const comments = /(\/\/.*|\/\*[\s\S]*?\*\/)/g;

    let html = source.replace(/</g, "&lt;").replace(/>/g, "&gt;");

    // Highlight vocabulary specifically
    sortedVocab.forEach((v) => {
      // Use a word boundary regex and wrap in a custom markup token so it's not overridden by syntax colors
      const regex = new RegExp(`\\b(${v.word})\\b`, "gi");
      html = html.replace(regex, `__VOCAB_${v.word}__`);
    });

    // Apply syntax highlighting
    html = html
      .replace(comments, '<span class="text-gray-500 italic">$&</span>')
      .replace(strings, '<span class="text-green-400">$&</span>')
      .replace(keywords, '<span class="text-blue-400 font-bold">$&</span>');

    // Restore vocabulary elements with tooltips
    sortedVocab.forEach((v) => {
      const escapedWord = `__VOCAB_${v.word}__`;
      // We use standard HTML titles for tooltips in server components to avoid client JS overhead,
      // though CSS tooltips are also an option.
      const replacement =
        `<mark class="group relative cursor-help bg-[var(--color-primary)]/20 text-[var(--color-primary)] rounded px-1 transition-colors hover:bg-[var(--color-primary)] hover:text-[#000]">` +
        v.word +
        `<span class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-48 p-2 bg-[var(--color-surface-2)] text-[var(--color-text)] text-xs border border-[var(--color-border-2)] rounded shadow-lg z-10 text-center font-sans tracking-normal font-medium ring-1 ring-black/5">
          <strong class="block text-[var(--color-primary)] mb-1">${v.definition}</strong>
          <span class="text-muted-foreground opacity-80 italic">"${v.exampleSentence}"</span>
        </span></mark>`;

      // Global replace our arbitrary tokens
      html = html.split(escapedWord).join(replacement);
    });

    return html;
  };

  return (
    <div className="flex flex-col w-full rounded-xl overflow-hidden border border-[var(--color-border)] shadow-sm bg-[#0d1117]">
      <div className="flex items-center gap-2 px-4 py-2 bg-[#161b22] border-b border-[var(--color-border-2)] text-xs font-mono text-gray-400">
        <Laptop className="w-3.5 h-3.5" />
        <span>English in Action (Hover over highlighted words)</span>
      </div>
      <div
        className="p-4 overflow-x-auto text-sm font-mono leading-relaxed"
        style={{ tabSize: 2 }}>
        <pre
          className="m-0 text-gray-300"
          dangerouslySetInnerHTML={{ __html: tokenize(code) }}
        />
      </div>
    </div>
  );
}
