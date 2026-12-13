import Link from "next/link";
import type { ComponentProps } from "react";

export function SelectableLink(props: Omit<ComponentProps<typeof Link>, "className">) {
  const appearance = props["aria-current"] ? "bg-primary text-on-primary" : "hover:bg-foreground/10";
  return <Link {...props} className={`rounded-sm px-3 py-1 ${appearance}`} />;
}
