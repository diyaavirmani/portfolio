"use client";

import { createContext } from "react";
import type { EditableId } from "./editable-ids";
import type { PanelId } from "./site-panels";

export type DeskAction = PanelId | "music" | "calendar" | "note";
export type Trigger = (action: DeskAction, source: HTMLElement | SVGElement) => void;
export const DeskActions = createContext<Trigger | null>(null);

// Named objects are the same navigation controls as their HTML counterparts.
export const hotspots: Partial<Record<EditableId, [DeskAction, string]>> = {
  pegboard: ["about", "About Diya"],
  "polaroid-series": ["about", "About Diya"],
  "lamp-books": ["stack", "Tech stack"],
  "pookie-mug": ["note", "Take a pen, leave a note"],
  "wall-frame": ["music", "Choose music"],
};
