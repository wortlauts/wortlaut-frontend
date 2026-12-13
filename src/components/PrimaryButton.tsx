import type { ComponentProps } from "react";

export function PrimaryButton(props: Omit<ComponentProps<"button">, "className">) {
  return (
    <button
      {...props}
      className="rounded-md bg-primary px-5 py-2 font-medium text-on-primary hover:bg-primary/85"
    />
  );
}
