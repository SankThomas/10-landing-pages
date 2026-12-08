import { questions } from "../data";
import { Minus } from "lucide-react";

export default function FAQs() {
  return (
    <section className="py-20">
      <div className="max-width px-8 grid gap-8 lg:grid-cols-[0.7fr_0.8fr]">
        <article className="space-y-6">
          <span className="eyebrow">A few useful details</span>
          <h2>The practical stuff.</h2>
          <p>A little clarity before your next step.</p>
        </article>

        <article>
          {questions.map((question, index) => (
            <div key={index} className="border-t border-text/30 py-6">
              <h4 className="text-text text-lg font-bold flex items-center justify-between">
                {question.question} <Minus className="size-4 inline" />
              </h4>
              <p className="text-text mt-4">{question.answer}</p>
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}
