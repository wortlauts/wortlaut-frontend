import type { SpeechDetail } from "@/api/types";
import { Highlighted } from "./Highlighted";

export function SpeechText({ speech }: { speech: SpeechDetail }) {
  const marked = speech.highlighted_text ?? null;
  const paragraphs = (marked ?? speech.text).split("\n").filter((paragraph) => paragraph.trim());

  return (
    <div className="flex flex-col gap-4 text-lg leading-relaxed">
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{marked ? <Highlighted highlight={paragraph} /> : paragraph}</p>
      ))}
    </div>
  );
}
