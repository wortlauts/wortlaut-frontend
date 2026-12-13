import { parseHighlight, type TextSegment } from "@/lib/highlight";

export function Highlighted({ highlight }: { highlight: string }) {
  return <MarkedText segments={parseHighlight(highlight)} />;
}

export function MarkedText({ segments }: { segments: TextSegment[] }) {
  return segments.map((segment, index) =>
    segment.marked ? <mark key={index}>{segment.text}</mark> : segment.text,
  );
}
