"use client";

import { useSyncExternalStore } from "react";
import { day, indiaDate, indiaMinute } from "./delhi-time";

// One minute timer for the entire desk. A hidden tab needs no clock ticks.
const listeners = new Set<() => void>();
let timer: number | undefined;

function tick() {
  window.clearTimeout(timer);
  if (document.hidden) return;
  listeners.forEach(notify => notify());
  timer = window.setTimeout(tick, 60_030 - Date.now() % 60_000);
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  if (listeners.size === 1) {
    document.addEventListener("visibilitychange", tick);
    tick();
  }
  return () => {
    listeners.delete(notify);
    if (!listeners.size) {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    }
  };
}

const minuteNow = () => indiaMinute(Date.now());
const dayNow = () => Math.floor(minuteNow() / day);
const serverTime = () => null;

export function useDelhiTime() {
  const minute = useSyncExternalStore(subscribe, minuteNow, serverTime);
  if (minute === null) return null;
  const dayNumber = Math.floor(minute / day);
  return { dayNumber, minutes: minute % day, ...indiaDate(dayNumber) };
}

// The calendar only re-renders at midnight.
export function useDelhiDate() {
  const today = useSyncExternalStore(subscribe, dayNow, serverTime);
  return today === null ? null : indiaDate(today);
}
