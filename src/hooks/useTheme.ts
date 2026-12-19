import { useCallback, useEffect, useState } from "react";
import { useLocalStorage } from "./useLocalStorage";

export type ThemePref = "light" | "dark" | "system";

const systemDark = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches;

export function useTheme() {
  const [pref, setPref] = useLocalStorage<ThemePref>("sf-theme", "system");
  const [sys, setSys] = useState(systemDark());

  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const on = () => setSys(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const dark = pref === "dark" || (pref === "system" && sys);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggle = useCallback(() => setPref(dark ? "light" : "dark"), [dark, setPref]);
  return { pref, setPref, dark, toggle };
}
