import type { ReactionInfo } from "@/api/types";
import { REACTION_LABELS, labelOf } from "@/lib/labels";

export function SpeechReactions({ reactions }: { reactions: ReactionInfo[] }) {
  if (reactions.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="reactions-heading">
      <h2 id="reactions-heading" className="mb-2 font-display text-lg font-medium">
        Reaktionen im Saal
      </h2>
      <ul className="flex flex-col gap-1 text-sm">
        {reactions.map((reaction, index) => {
          const detail = [reaction.source, reaction.text].filter(Boolean).join(": ");
          return (
            <li key={index}>
              <span className="font-medium">{labelOf(REACTION_LABELS, reaction.type)}</span>
              {detail && ` – ${detail}`}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
