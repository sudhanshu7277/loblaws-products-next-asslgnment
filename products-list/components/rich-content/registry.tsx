import type { ComponentType } from "react";
import type { RichContent, RichContentPropsMap } from "@/types/richContent";
import { PromoBanner } from "./PromoBanner";
import { SectionHeader } from "./SectionHeader";

/**
 * Maps each rich content type to its component. Typed so that every type in
 * `RichContentPropsMap` must be registered with a component taking its props.
 */
const RICH_CONTENT_COMPONENTS: { [K in keyof RichContentPropsMap]: ComponentType<RichContentPropsMap[K]> } = {
  promoBanner: PromoBanner,
  sectionHeader: SectionHeader
};

/** Renders any rich content item by looking up its component. */
export function RichContentRenderer({ content }: { content: RichContent }) {
  // TS can't correlate `type` and `props` through the indexed lookup; the
  // registry's mapped type above guarantees they match.
  const Component = RICH_CONTENT_COMPONENTS[content.type] as ComponentType<typeof content.props>;
  return <Component {...content.props} />;
}
