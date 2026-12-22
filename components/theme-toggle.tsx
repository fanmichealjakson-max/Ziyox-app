"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return <span className="icon-button" aria-hidden="true"><Sun size={18}/></span>;
  const dark = theme === "dark";
  return <button className="icon-button" onClick={() => setTheme(dark ? "light" : "dark")} aria-label="تغيير المظهر">
    {dark ? <Sun size={18}/> : <Moon size={18}/>}
  </button>;
}
