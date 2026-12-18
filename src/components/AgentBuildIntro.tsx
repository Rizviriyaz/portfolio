"use client";

import React, { useEffect, useRef, useState } from "react";

interface AgentBuildIntroProps {
  active: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
  onComplete: () => void;
}

interface AgentVisual {
  id: number;
  name: string;
  color: string;
  badgeBg: string;
  badgeFg: string;
  x: number;
  y: number;
  pressing: boolean;
}

interface WireframeBox {
  id: string;
  left: number;
  top: number;
  width: number;
  height: number;
  color: string;
  fading: boolean;
}

interface CaretSweep {
  id: string;
  left: number;
  top: number;
  height: number;
  color: string;
}

const AGENT_CONFIGS = [
  { name: "shell-agent", color: "#171717", badgeBg: "#D6C3A5", badgeFg: "#171717", border: "#6E593D" },
  { name: "layout-agent", color: "#292929", badgeBg: "#E8DDCC", badgeFg: "#171717", border: "#88847D" },
  { name: "copy-agent", color: "#171717", badgeBg: "#171717", badgeFg: "#F8F7F3", border: "#171717" },
  { name: "ui-agent", color: "#292929", badgeBg: "#D6C3A5", badgeFg: "#171717", border: "#6E593D" },
  { name: "stack-agent", color: "#171717", badgeBg: "#E8DDCC", badgeFg: "#171717", border: "#88847D" },
  { name: "nav-agent", color: "#292929", badgeBg: "#171717", badgeFg: "#F8F7F3", border: "#171717" },
];

function collectPageTargets(rootEl: HTMLElement): HTMLElement[] {
  const explicit = Array.from(rootEl.querySelectorAll<HTMLElement>("[data-agent-step]"));
  const mainEl = rootEl.querySelector<HTMLElement>("#editor-main-content");

  // If the current editor view inside #editor-main-content doesn't have explicit data-agent-step
  // markers (e.g. CaseStudyView, SkillsView, ExperienceView), automatically include its sections.
  const mainHasExplicit =
    mainEl !== null && mainEl.querySelector("[data-agent-step]") !== null;

  const autoMainTargets: HTMLElement[] = [];
  if (mainEl && !mainHasExplicit) {
    const innerWrapper = mainEl.firstElementChild as HTMLElement | null;
    if (innerWrapper) {
      const candidates = innerWrapper.querySelectorAll<HTMLElement>(
        ":scope > header, :scope > section, :scope > div > article, :scope > div > section, :scope > div > div, :scope > form"
      );
      if (candidates.length > 0) {
        candidates.forEach((el) => {
          if (!el.dataset.agentKind) {
            el.dataset.agentKind = el.tagName === "HEADER" ? "box" : "box";
          }
          autoMainTargets.push(el);
        });
      } else {
        autoMainTargets.push(innerWrapper);
      }
    }
  }

  // Merge and deduplicate, keeping only visible elements in the current viewport/layout
  const seen = new Set<HTMLElement>();
  const combined: HTMLElement[] = [];

  for (const el of [...explicit, ...autoMainTargets]) {
    if (seen.has(el)) continue;
    seen.add(el);
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      combined.push(el);
    }
  }

  return combined;
}

function clearTargetStyles(el: HTMLElement) {
  el.style.opacity = "";
  el.style.clipPath = "";
  el.style.transition = "";
}

export function AgentBuildIntro({
  active,
  containerRef,
  onComplete,
}: AgentBuildIntroProps) {
  const [agents, setAgents] = useState<AgentVisual[]>([]);
  const [boxes, setBoxes] = useState<WireframeBox[]>([]);
  const [carets, setCarets] = useState<CaretSweep[]>([]);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const cancelledRef = useRef(false);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const rootEl = containerRef.current;
    if (!rootEl || prefersReduced) {
      if (rootEl) {
        collectPageTargets(rootEl).forEach(clearTargetStyles);
      }
      const raf = window.requestAnimationFrame(() => onComplete());
      return () => window.cancelAnimationFrame(raf);
    }

    cancelledRef.current = false;
    let allTargets: HTMLElement[] = [];
    const timers: number[] = [];

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        if (cancelledRef.current) {
          resolve();
          return;
        }
        const id = window.setTimeout(resolve, ms);
        timers.push(id);
      });

    const revealAll = () => {
      allTargets.forEach((el) => {
        el.style.transition = "opacity 160ms ease-out";
        el.style.opacity = "1";
        el.style.clipPath = "";
      });
      const cleanupTimer = window.setTimeout(() => {
        allTargets.forEach(clearTargetStyles);
      }, 200);
      timers.push(cleanupTimer);
    };

    const runBuildSequence = async () => {
      // Wait a frame for layout & tab-enter to settle before measuring
      await sleep(160);
      if (cancelledRef.current) return;

      allTargets = collectPageTargets(rootEl);
      if (allTargets.length === 0) {
        onComplete();
        return;
      }

      // Separate visible targets (to animate live) from far-below-fold targets (revealed at end)
      const viewportLimit = window.innerHeight + 120;
      const visibleTargets: HTMLElement[] = [];
      const offscreenTargets: HTMLElement[] = [];

      for (const el of allTargets) {
        const rect = el.getBoundingClientRect();
        if (rect.top < viewportLimit && rect.bottom > -20) {
          visibleTargets.push(el);
        } else {
          offscreenTargets.push(el);
        }
      }

      const targetsToAnimate = visibleTargets.length > 0 ? visibleTargets : allTargets.slice(0, 12);

      // Hide elements cleanly without altering text or layout flow
      allTargets.forEach((el) => {
        el.style.opacity = "0";
        el.style.transition = "none";
        if (el.dataset.agentKind === "type") {
          el.style.clipPath = "inset(0 100% 0 0)";
        }
      });

      const isMobile = window.innerWidth < 700;
      const agentCount = Math.min(isMobile ? 3 : 6, Math.max(2, targetsToAnimate.length));

      const initialAgents: AgentVisual[] = AGENT_CONFIGS.slice(0, agentCount).map((cfg, idx) => ({
        id: idx,
        name: cfg.name,
        color: cfg.color,
        badgeBg: cfg.badgeBg,
        badgeFg: cfg.badgeFg,
        x: Math.round((window.innerWidth / (agentCount + 1)) * (idx + 1)),
        y: 28,
        pressing: false,
      }));

      setAgents(initialAgents);
      setProgress({ done: 0, total: targetsToAnimate.length });

      let completed = 0;

      // Distribute targets round-robin across agents so shell + content build simultaneously
      const buckets: HTMLElement[][] = Array.from({ length: agentCount }, () => []);
      targetsToAnimate.forEach((el, idx) => {
        buckets[idx % agentCount].push(el);
      });

      const runAgentWorker = async (agentIdx: number) => {
        const cfg = AGENT_CONFIGS[agentIdx];
        const queue = buckets[agentIdx];
        await sleep(agentIdx * 130);

        for (const el of queue) {
          if (cancelledRef.current) return;

          const rect = el.getBoundingClientRect();
          const targetX = Math.max(
            10,
            Math.min(window.innerWidth - 96, rect.left + Math.min(36, rect.width * 0.25))
          );
          const targetY = Math.max(
            14,
            Math.min(window.innerHeight - 36, rect.top + Math.min(20, rect.height * 0.45))
          );

          // 1. Glide cursor to element
          setAgents((prev) =>
            prev.map((a) => (a.id === agentIdx ? { ...a, x: targetX, y: targetY } : a))
          );
          await sleep(300);
          if (cancelledRef.current) return;

          const kind = el.dataset.agentKind || "box";
          const uid = `${agentIdx}-${Math.random().toString(36).slice(2, 7)}`;

          if (kind === "type") {
            const caretId = `caret-${uid}`;
            el.style.opacity = "1";
            el.style.transition = "clip-path 520ms cubic-bezier(0.22, 1, 0.36, 1)";
            el.style.clipPath = "inset(0 0% 0 0)";

            setCarets((prev) => [
              ...prev,
              {
                id: caretId,
                left: rect.left,
                top: rect.top + 2,
                height: Math.max(18, Math.min(44, rect.height)),
                color: cfg.border,
              },
            ]);
            await sleep(40);
            setCarets((prev) =>
              prev.map((c) =>
                c.id === caretId
                  ? { ...c, left: Math.min(window.innerWidth - 20, rect.right - 2) }
                  : c
              )
            );
            setAgents((prev) =>
              prev.map((a) =>
                a.id === agentIdx
                  ? {
                      ...a,
                      x: Math.min(window.innerWidth - 88, rect.right - 10),
                      y: Math.min(window.innerHeight - 36, rect.top + rect.height * 0.5),
                    }
                  : a
              )
            );
            await sleep(500);
            setCarets((prev) => prev.filter((c) => c.id !== caretId));
            el.style.clipPath = "";
          } else {
            const boxId = `box-${uid}`;
            setBoxes((prev) => [
              ...prev,
              {
                id: boxId,
                left: rect.left,
                top: rect.top,
                width: rect.width,
                height: rect.height,
                color: cfg.border,
                fading: false,
              },
            ]);
            await sleep(250);
            if (cancelledRef.current) return;

            if (kind === "click") {
              setAgents((prev) =>
                prev.map((a) => (a.id === agentIdx ? { ...a, pressing: true } : a))
              );
              await sleep(160);
              setAgents((prev) =>
                prev.map((a) => (a.id === agentIdx ? { ...a, pressing: false } : a))
              );
            }

            el.style.transition = "opacity 260ms ease-out";
            el.style.opacity = "1";

            setBoxes((prev) =>
              prev.map((b) => (b.id === boxId ? { ...b, fading: true } : b))
            );
            await sleep(240);
            setBoxes((prev) => prev.filter((b) => b.id !== boxId));
          }

          completed += 1;
          setProgress({ done: completed, total: targetsToAnimate.length });
        }
      };

      await Promise.all(
        Array.from({ length: agentCount }, (_, idx) => runAgentWorker(idx))
      );

      if (!cancelledRef.current) {
        // Reveal any remaining below-the-fold sections cleanly
        offscreenTargets.forEach((el) => {
          el.style.opacity = "1";
          el.style.clipPath = "";
        });
        revealAll();
        await sleep(340);
        if (!cancelledRef.current) {
          setAgents([]);
          setBoxes([]);
          setCarets([]);
          onComplete();
        }
      }
    };

    runBuildSequence();

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cancelledRef.current = true;
        revealAll();
        onComplete();
      }
    };
    window.addEventListener("keydown", handleEsc);

    return () => {
      cancelledRef.current = true;
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("keydown", handleEsc);
      revealAll();
    };
  }, [active, containerRef, onComplete]);

  if (!active) return null;

  const handleSkip = () => {
    cancelledRef.current = true;
    const rootEl = containerRef.current;
    if (rootEl) {
      collectPageTargets(rootEl).forEach((el) => {
        el.style.transition = "opacity 140ms ease-out";
        el.style.opacity = "1";
        el.style.clipPath = "";
      });
    }
    setAgents([]);
    setBoxes([]);
    setCarets([]);
    onComplete();
  };

  return (
    <div
      className="fixed inset-0 z-50 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Wireframe bounding boxes */}
      {boxes.map((box) => (
        <div
          key={box.id}
          style={{
            transform: `translate3d(${box.left}px, ${box.top}px, 0)`,
            width: `${box.width}px`,
            height: `${box.height}px`,
            borderColor: box.color,
            opacity: box.fading ? 0 : 1,
          }}
          className="fixed top-0 left-0 border border-dashed bg-[#d6c3a5]/10 transition-opacity duration-200"
        >
          <span
            style={{ borderColor: box.color }}
            className="absolute -top-1 -left-1 w-2 h-2 bg-[#f8f7f3] border"
          />
          <span
            style={{ borderColor: box.color }}
            className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#f8f7f3] border"
          />
        </div>
      ))}

      {/* Typing carets */}
      {carets.map((caret) => (
        <div
          key={caret.id}
          style={{
            transform: `translate3d(${caret.left}px, ${caret.top}px, 0)`,
            height: `${caret.height}px`,
            backgroundColor: caret.color,
          }}
          className="fixed top-0 left-0 w-[2px] transition-transform duration-500 ease-out"
        />
      ))}

      {/* Simulated Cursor Agents */}
      {agents.map((agent) => (
        <div
          key={agent.id}
          style={{
            transform: `translate3d(${agent.x}px, ${agent.y}px, 0)`,
          }}
          className="fixed top-0 left-0 transition-transform duration-300 ease-out will-change-transform"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            className={`drop-shadow-[0_2px_5px_rgba(23,23,23,0.22)] transition-transform duration-100 ${
              agent.pressing ? "scale-75" : "scale-100"
            }`}
          >
            <path
              d="M2 1.5L15.5 7.5L9.5 9.8L7.2 15.8L2 1.5Z"
              fill={agent.color}
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{ backgroundColor: agent.badgeBg, color: agent.badgeFg }}
            className="ml-3 -mt-1 inline-block px-1.5 py-0.5 rounded border border-[#cfc3af] text-[10px] font-mono font-semibold shadow-sm whitespace-nowrap"
          >
            {agent.name}
          </span>
        </div>
      ))}

      {/* Floating Status / Skip Pill */}
      <div className="pointer-events-auto fixed bottom-9 left-1/2 -translate-x-1/2 flex items-center gap-3 pl-3.5 pr-1.5 py-1.5 rounded-full bg-[#ffffff]/95 border border-[#cfc3af] shadow-xl text-xs font-mono text-[#171717]">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#6e593d] animate-pulse" />
          <span className="text-[#292929]">
            {agents.length || 4} agents building page
          </span>
          {progress.total > 0 && (
            <span className="hidden sm:inline text-[#6f6b64]">
              ({progress.done}/{progress.total})
            </span>
          )}
        </span>
        <button
          type="button"
          onClick={handleSkip}
          className="px-3 py-1 rounded-full bg-[#d6c3a5] hover:bg-[#e8ddcc] text-[#171717] font-semibold text-[11px] transition-colors cursor-pointer"
        >
          Show it now
        </button>
      </div>
    </div>
  );
}
