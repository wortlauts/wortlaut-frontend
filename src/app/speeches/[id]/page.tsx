import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSpeech } from "@/api/speechesApi";
import { CopyQuoteButton } from "@/components/CopyQuoteButton";
import { QuoteHint } from "@/components/QuoteHint";
import { SpeechHeader } from "@/components/SpeechHeader";
import { SpeechReactions } from "@/components/SpeechReactions";
import { SpeechText } from "@/components/SpeechText";
import { formatDate } from "@/lib/formatDate";
import { toQuoteSource } from "@/lib/quote";
import { parseSearchQuery } from "@/search/searchQuery";

const SPEECH_TEXT_ID = "speech-text";

async function loadSpeech({ params, searchParams }: PageProps<"/speeches/[id]">) {
  const { q, mode } = parseSearchQuery(await searchParams);
  return getSpeech((await params).id, { q, mode });
}

export async function generateMetadata(props: PageProps<"/speeches/[id]">): Promise<Metadata> {
  const speech = await loadSpeech(props);
  return speech
    ? { title: `${speech.speaker.name}, ${formatDate(speech.date)} – Wortlaut` }
    : { title: "Rede nicht gefunden – Wortlaut" };
}

export default async function SpeechPage(props: PageProps<"/speeches/[id]">) {
  const speech = await loadSpeech(props);
  if (speech === null) {
    notFound();
  }

  return (
    <div className="flex flex-col xl:grid xl:grid-cols-[1fr_minmax(0,48rem)_1fr]">
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 xl:col-start-2 xl:row-start-1">
        <SpeechHeader speech={speech}>
          <QuoteHint />
        </SpeechHeader>
        <SpeechText id={SPEECH_TEXT_ID} speech={speech} />
        <SpeechReactions reactions={speech.reactions} />
        <footer className="border-t border-border pt-4 text-sm text-muted">
          <p>
            Quelle:{" "}
            <a href={speech.source_url} className="text-accent underline">
              Plenarprotokoll des Deutschen Bundestags (PDF)
            </a>
            . {speech.rights.attribution}
          </p>
        </footer>
      </article>
      <aside
        aria-label="Werkzeuge zur Rede"
        className="fixed right-4 bottom-4 xl:sticky xl:top-6 xl:right-auto xl:bottom-auto xl:col-start-3 xl:row-start-1 xl:mt-32 xl:self-start xl:justify-self-start"
      >
        <CopyQuoteButton source={toQuoteSource(speech)} textId={SPEECH_TEXT_ID} />
      </aside>
    </div>
  );
}
