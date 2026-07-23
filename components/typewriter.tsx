"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TypewriterProps {
  text: string;
  speed?: number; // ms per character
  startDelay?: number;
  cursor?: boolean;
  className?: string;
  onDone?: () => void;
}

export function Typewriter({
  text,
  speed = 24,
  startDelay = 0,
  cursor = true,
  className,
  onDone,
}: TypewriterProps) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    setShown("");
    setDone(false);
    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    const startTimer = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setShown(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
          onDoneRef.current?.();
        }
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(startTimer);
      clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return (
    <span className={cn(className)}>
      {shown}
      {cursor && !done && <span className="ml-0.5 inline-block w-[2px] animate-blink bg-current align-middle" style={{ height: "1em" }} />}
    </span>
  );
}
