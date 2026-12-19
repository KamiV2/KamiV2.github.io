import RichText from "@/components/RichText";
import { sections, type Section } from "@/content/article";
import type { ComponentProps } from "react";

export function section(id: string): Section {
  const all = sections.flatMap((s) => [s, ...(s.subsections ?? [])]);
  const found = all.find((s) => s.id === id);
  if (!found) throw new Error(`No section "${id}"`);
  return found;
}

export function Prose({ body, renderRef }: { body: string[]; renderRef?: ComponentProps<typeof RichText>["renderRef"] }) {
  return body.map((p, i) => (
    <p key={i}>
      <RichText text={p} renderRef={renderRef} />
    </p>
  ));
}

export const monthYear = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export const today = () =>
  new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
