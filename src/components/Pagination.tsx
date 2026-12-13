import { visiblePages } from "@/lib/pagination";
import { searchHref, type SearchQuery } from "@/search/searchQuery";
import { SelectableLink } from "./SelectableLink";

interface PaginationProps {
  query: SearchQuery;
  page: number;
  pages: number;
}

export function Pagination({ query, page, pages }: PaginationProps) {
  if (pages <= 1) {
    return null;
  }
  const hrefOf = (target: number) => searchHref(query, { page: String(target) });

  return (
    <nav aria-label="Seiten" className="flex flex-wrap items-center gap-1">
      {page > 1 && (
        <SelectableLink href={hrefOf(page - 1)}>Zurück</SelectableLink>
      )}
      {visiblePages(page, pages).map((target) => (
        <SelectableLink
          key={target}
          href={hrefOf(target)}
          aria-current={target === page ? "page" : undefined}
        >
          {target}
        </SelectableLink>
      ))}
      {page < pages && (
        <SelectableLink href={hrefOf(page + 1)}>Weiter</SelectableLink>
      )}
    </nav>
  );
}
