import type { SpeechDetail } from "@/api/types";

export const TERM = "Digitalisierung";
export const TERM_WITHOUT_HITS = "Blauwal";
export const TERM_WITH_MANY_HITS = "Haushalt";
export const TERM_REJECTED_BY_API = "ungültig";
export const TERM_WHILE_API_IS_DOWN = "Ausfall";
export const TERM_WITHOUT_TREND = "Trendausfall";

export const SPEAKER = "Anna Muster";
export const SPEAKER_NAME_PREFIX = "Mus";
export const UNKNOWN_SPEECH_ID = "99-99-99999";

interface SpeechSeed {
  id: string;
  date: string;
  legislativePeriod: number;
  session: number;
  agendaItem: string;
  speaker: { name: string; faction: string };
  text: string;
  reactions?: SpeechDetail["reactions"];
}

function speech(seed: SpeechSeed): SpeechDetail {
  return {
    id: seed.id,
    legislative_period: seed.legislativePeriod,
    session: seed.session,
    date: seed.date,
    agenda_item: seed.agendaItem,
    delivery: "plenary",
    speaker: { id: seed.speaker.name, name: seed.speaker.name, faction: seed.speaker.faction, role: null },
    text: seed.text,
    reactions: seed.reactions ?? [],
    word_count: seed.text.split(" ").length,
    source_url: `https://dserver.bundestag.de/btp/${seed.legislativePeriod}/${seed.id}.pdf`,
    rights: {
      license: "Official work (section 5 UrhG)",
      attribution: "Deutscher Bundestag",
      allowed_actions: ["read", "quote"],
    },
    highlighted_text: null,
  };
}

export const SPEECH_ABOUT_DIGITALISATION = speech({
  id: "21-10-00100",
  date: "2025-11-14",
  legislativePeriod: 21,
  session: 10,
  agendaItem: "Digitale Verwaltung",
  speaker: { name: SPEAKER, faction: "SPD" },
  text: "Die Digitalisierung der Verwaltung ist ein zentrales Thema. Wir brauchen eine soziale Marktwirtschaft.",
  reactions: [
    { type: "applause", source: "SPD", text: null },
    { type: "heckle", source: "Max Frager [AfD]", text: "Das stimmt nicht!" },
  ],
});

export const SPEECH_OF_OTHER_FACTION = speech({
  id: "21-10-00200",
  date: "2025-11-14",
  legislativePeriod: 21,
  session: 10,
  agendaItem: "Digitale Verwaltung",
  speaker: { name: "Max Frager", faction: "AfD" },
  text: "Die Verwaltung muss schlanker werden. Die Digitalisierung kostet Geld.",
});

export const EARLIER_SPEECH_OF_SAME_SPEAKER = speech({
  id: "20-05-00100",
  date: "2022-06-01",
  legislativePeriod: 20,
  session: 5,
  agendaItem: "Breitband",
  speaker: { name: SPEAKER, faction: "SPD" },
  text: "Schnelles Breitband ist die Grundlage für die Digitalisierung.",
});

export const SPEECHES_ABOUT_DIGITALISATION = [
  SPEECH_ABOUT_DIGITALISATION,
  SPEECH_OF_OTHER_FACTION,
  EARLIER_SPEECH_OF_SAME_SPEAKER,
];

export const SPEECHES_OF_SPEAKER = [SPEECH_ABOUT_DIGITALISATION, EARLIER_SPEECH_OF_SAME_SPEAKER];

export const BUDGET_SPEECH_COUNT = 45;

export const BUDGET_SPEECHES = Array.from({ length: BUDGET_SPEECH_COUNT }, (_, index) =>
  speech({
    id: `21-30-${String(index).padStart(5, "0")}`,
    date: "2026-03-05",
    legislativePeriod: 21,
    session: 30,
    agendaItem: "Bundeshaushalt",
    speaker: { name: `Berta Beispiel ${index + 1}`, faction: "CDU/CSU" },
    text: "Der Haushalt steht auf soliden Füßen.",
  }),
);
