"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Cycles through words with a soft blur-in. Screen readers get the first word only. */
export function RotatingText({
  words,
  interval = 2600,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <>
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true" className={cn("inline-block", className)}>
        <span key={index} className="animate-word-in inline-block">
          {words[index]}
        </span>
      </span>
    </>
  );
}
