import { useEffect, useState } from "react";

type CursorMode = "idle" | "view" | "create";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [mode, setMode] = useState<CursorMode>("idle");

  useEffect(() => {
    function move(event: MouseEvent) {
      setPosition({ x: event.clientX, y: event.clientY });
      const target = event.target as HTMLElement;
      const cursorMode = target.closest("[data-cursor]")?.getAttribute("data-cursor") as CursorMode | null;
      setMode(cursorMode ?? "idle");
    }

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className={`pointer-events-none fixed left-0 top-0 z-[100] hidden -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,background-color,border-color] duration-200 md:block ${mode === "idle" ? "h-5 w-5 border-ink/70 bg-ink/5" : mode === "view" ? "h-16 w-16 border-orange bg-orange/20" : "h-20 w-20 border-violet bg-violet/18"}`}
      style={{ transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)` }}
    />
  );
}
