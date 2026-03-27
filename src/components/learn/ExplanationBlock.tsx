export default function ExplanationBlock({
  explanation,
}: {
  explanation: string;
}) {
  return (
    <section className="prose prose-invert max-w-none">
      <div className="text-lg leading-relaxed text-gray-300 font-sora space-y-6">
        {explanation.split("\n\n").map((paragraph, idx) => (
          <p
            key={idx}
            className="first-letter:text-3xl first-letter:font-bold first-letter:text-white first-letter:mr-1">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
