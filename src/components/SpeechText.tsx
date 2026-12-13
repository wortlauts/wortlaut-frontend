import type { SpeechDetail } from "@/api/types";
import { parseHighlight, splitIntoParagraphs } from "@/lib/highlight";
import { MarkedText } from "./Highlighted";

export function SpeechText({ id, speech }: { id: string; speech: SpeechDetail }) {
  const segments = speech.highlighted_text
    ? parseHighlight(speech.highlighted_text)
    : [{ text: speech.text, marked: false }];

  return (
    <div id={id} className="flex flex-col gap-4 text-lg leading-relaxed">
      {splitIntoParagraphs(segments).map((paragraph, index) => (
        <p key={index}>
          <MarkedText segments={paragraph} />
        </p>
      ))}
    </div>
  );
}
