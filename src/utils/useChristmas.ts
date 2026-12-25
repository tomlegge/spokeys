import { useLayoutEffect, useState } from "react";

/** True on 25 December in the visitor's own time zone.
 *  Add ?christmas=on (before the #) to the URL to preview it on any day. */
export function isChristmasDay(now: Date = new Date()): boolean {
  const preview =
    new URLSearchParams(window.location.search).get("christmas") === "on";
  return preview || (now.getMonth() === 11 && now.getDate() === 25);
}

/** Sets data-festive="christmas" on <html> for the day. Re-checks every
 *  minute so a tab left open across midnight switches itself on or off. */
export function useChristmas(): boolean {
  const [isChristmas, setIsChristmas] = useState(() => isChristmasDay());

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (isChristmas) root.setAttribute("data-festive", "christmas");
    else root.removeAttribute("data-festive");
  }, [isChristmas]);

  useLayoutEffect(() => {
    const id = window.setInterval(
      () => setIsChristmas(isChristmasDay()),
      60_000,
    );
    return () => window.clearInterval(id);
  }, []);

  return isChristmas;
}
