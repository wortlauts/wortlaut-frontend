import { CopyIcon } from "./CopyIcon";

export function QuoteHint() {
  return (
    <p className="mt-2 flex items-center gap-2 text-sm text-muted xl:hidden">
      <CopyIcon />
      Stelle markieren, um sie als Zitat zu kopieren
    </p>
  );
}
