"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";

const subscribeToMount = () => () => {};
const getClientMountSnapshot = () => true;
const getServerMountSnapshot = () => false;

interface ThemeToggleProps {
  darkLabel: string;
  lightLabel: string;
}

export function ThemeToggle({ darkLabel, lightLabel }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const isMounted = useSyncExternalStore(
    subscribeToMount,
    getClientMountSnapshot,
    getServerMountSnapshot,
  );
  const isDark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="secondary"
      className="min-h-11 min-w-11 rounded-full border-ink bg-gold px-3 text-ink hover:bg-cyan hover:text-ink"
      aria-label={isMounted && isDark ? lightLabel : darkLabel}
      aria-pressed={isMounted && isDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      {isMounted && isDark ? (
        <Moon aria-hidden="true" className="size-5" />
      ) : (
        <Sun aria-hidden="true" className="size-5" />
      )}
    </Button>
  );
}
