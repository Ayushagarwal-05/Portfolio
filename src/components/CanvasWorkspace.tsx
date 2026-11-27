"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Terminal,
  Briefcase,
  FolderGit2,
  Cpu,
  User,
  Gamepad2,
  RotateCcw,
  Compass,
  Palette,
  ArrowLeft,
} from "lucide-react";
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { THEME_OPTIONS, useTheme } from "./ThemeProvider";

type CardId = "about" | "experience" | "projects" | "skills" | "terminal" | "snake";

interface CardState {
  id: CardId;
  title: string;
  ico: string;
  x: number;
  y: number;
  w: number;
  h: number;
  open: boolean;
  z: number;
}

const INITIAL_CARDS: CardState[] = [
  { id: "about", title: "About.md", ico: "AA", x: -460, y: -220, w: 340, h: 270, open: true, z: 2 },
  { id: "projects", title: "Projects (5)", ico: "05", x: 140, y: -230, w: 370, h: 320, open: true, z: 3 },
  { id: "terminal", title: "ayush@canvas:~", ico: ">_", x: -460, y: 80, w: 380, h: 290, open: true, z: 4 },
  { id: "skills", title: "Toolbox", ico: "AI", x: 140, y: 120, w: 350, h: 270, open: false, z: 5 },
  { id: "experience", title: "Experience", ico: "XP", x: -160, y: 170, w: 360, h: 270, open: false, z: 6 },
  { id: "snake", title: "Snake.exe", ico: "🎮", x: 220, y: -60, w: 280, h: 330, open: false, z: 7 },
];

function MiniTerminal() {
  const [lines, setLines] = useState<{ kind: "out" | "in" | "accent"; text: string }[]>([
    { kind: "accent", text: "ayush-os v2.0 — type 'help' for commands" },
    { kind: "out", text: "Active theme loaded. Ready." },
  ]);
  const [input, setInput] = useState("");
  const { setTheme } = useTheme();
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    const next: { kind: "out" | "in" | "accent"; text: string }[] = [
      ...lines,
      { kind: "in", text: `$ ${raw.trim()}` },
    ];

    if (cmd === "help") {
      next.push({
        kind: "out",
        text: "Commands: whoami, skills, projects, experience, contact, theme mint, theme lavender, clear",
      });
    } else if (cmd === "whoami") {
      next.push({
        kind: "accent",
        text: `${PROFILE.fullName} — ${PROFILE.role} (${PROFILE.location})`,
      });
      next.push({ kind: "out", text: PROFILE.aboutLede });
    } else if (cmd === "skills") {
      SKILL_GROUPS.forEach((g) => {
        next.push({
          kind: "out",
          text: `${g.label}: ${g.items.map((i) => i.name).join(", ")}`,
        });
      });
    } else if (cmd === "projects") {
      PROJECTS.forEach((p) => {
        next.push({ kind: "out", text: `${p.no}. ${p.title} — ${p.tagline}` });
      });
    } else if (cmd === "experience") {
      EXPERIENCES.forEach((e) => {
        next.push({
          kind: "out",
          text: `${e.company} | ${e.role} (${e.period})`,
        });
      });
    } else if (cmd === "contact") {
      next.push({ kind: "accent", text: `Email: ${PROFILE.email}` });
      next.push({ kind: "out", text: `GitHub: ${PROFILE.github}` });
    } else if (cmd === "theme mint") {
      setTheme("dark-mint");
      next.push({ kind: "accent", text: "Switched accent to #80EF80 (Mint Green)" });
    } else if (cmd === "theme lavender") {
      setTheme("dark-lavender");
      next.push({ kind: "accent", text: "Switched accent to #D3D3FF (Soft Lavender)" });
    } else if (cmd === "clear") {
      setLines([]);
      return;
    } else {
      next.push({ kind: "out", text: `Command not found: ${cmd}. Try 'help'.` });
    }
    setLines(next);
  };

  return (
    <div
      ref={bodyRef}
      className="flex h-full flex-col rounded-lg p-3 font-mono text-xs"
      style={{ background: "#0b0d0c", border: "1.5px solid var(--border)" }}
    >
      <div className="flex-1 space-y-1.5 overflow-y-auto pr-1">
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              color:
                line.kind === "accent"
                  ? "var(--accent)"
                  : line.kind === "in"
                  ? "#f4f4f5"
                  : "#a1a1aa",
              whiteSpace: "pre-wrap",
            }}
          >
            {line.text}
          </div>
        ))}
      </div>
      <form
        className="mt-2 flex items-center gap-2 border-t pt-2"
        style={{ borderColor: "#27272f" }}
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput("");
        }}
      >
        <span style={{ color: "var(--accent)" }}>$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help'..."
          className="w-full bg-transparent text-xs outline-none"
          style={{ color: "#f4f4f5" }}
        />
      </form>
    </div>
  );
}

function MiniSnake() {
  const SIZE = 11;
  const [snake, setSnake] = useState<[number, number][]>([
    [5, 5],
    [4, 5],
  ]);
  const [food, setFood] = useState<[number, number]>([8, 5]);
  const [dir, setDir] = useState<[number, number]>([1, 0]);
  const [running, setRunning] = useState(false);
  const [over, setOver] = useState(false);
  const dirRef = useRef(dir);
  dirRef.current = dir;

  useEffect(() => {
    if (!running || over) return;
    const id = setInterval(() => {
      setSnake((prev) => {
        const [hx, hy] = prev[0];
        const [dx, dy] = dirRef.current;
        const nx = hx + dx;
        const ny = hy + dy;
        if (
          nx < 0 ||
          ny < 0 ||
          nx >= SIZE ||
          ny >= SIZE ||
          prev.some(([px, py]) => px === nx && py === ny)
        ) {
          setOver(true);
          setRunning(false);
          return prev;
        }
        const ate = nx === food[0] && ny === food[1];
        const nextSnake: [number, number][] = [[nx, ny], ...prev];
        if (!ate) nextSnake.pop();
        else {
          setFood([
            Math.floor(Math.random() * SIZE),
            Math.floor(Math.random() * SIZE),
          ]);
        }
        return nextSnake;
      });
    }, 150);
    return () => clearInterval(id);
  }, [running, over, food]);

  const reset = () => {
    setSnake([
      [5, 5],
      [4, 5],
    ]);
    setDir([1, 0]);
    setFood([8, 5]);
    setOver(false);
    setRunning(true);
  };

  return (
    <div
      className="flex flex-col items-center gap-3 outline-none"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowUp" || e.key === "w") setDir([0, -1]);
        if (e.key === "ArrowDown" || e.key === "s") setDir([0, 1]);
        if (e.key === "ArrowLeft" || e.key === "a") setDir([-1, 0]);
        if (e.key === "ArrowRight" || e.key === "d") setDir([1, 0]);
      }}
    >
      <div
        className="grid gap-0.5 rounded-lg p-1.5"
        style={{
          gridTemplateColumns: `repeat(${SIZE}, 18px)`,
          border: "2px solid var(--border)",
          background: "var(--canvas-base)",
        }}
      >
        {Array.from({ length: SIZE * SIZE }).map((_, idx) => {
          const x = idx % SIZE;
          const y = Math.floor(idx / SIZE);
          const isHead = snake[0][0] === x && snake[0][1] === y;
          const isBody = snake.some(([sx, sy], i) => i > 0 && sx === x && sy === y);
          const isFood = food[0] === x && food[1] === y;
          return (
            <div
              key={idx}
              style={{
                width: 18,
                height: 18,
                borderRadius: isFood ? "999px" : "3px",
                background: isHead
                  ? "var(--accent)"
                  : isBody
                  ? "color-mix(in srgb, var(--accent) 55%, var(--surface))"
                  : isFood
                  ? "#f59e0b"
                  : "var(--surface)",
              }}
            />
          );
        })}
      </div>

      <div className="flex w-full items-center justify-between text-xs font-mono">
        <span>Score: {snake.length - 2}</span>
        <button
          type="button"
          onClick={reset}
          className="rounded-md px-3 py-1 font-bold"
          style={{
            background: "var(--accent)",
            color: "var(--accent-ink)",
            border: "1.5px solid var(--border)",
          }}
        >
          {over ? "Retry" : running ? "Restart" : "Play (focus & arrows)"}
        </button>
      </div>
    </div>
  );
}

export function CanvasWorkspace() {
  const [cards, setCards] = useState<CardState[]>(INITIAL_CARDS);
  const [focused, setFocused] = useState<CardId>("terminal");
  const [cam, setCam] = useState({ x: 0, y: 0, zoom: 1 });
  const { theme, cycleTheme } = useTheme();
  const activeTheme = THEME_OPTIONS.find((t) => t.id === theme) ?? THEME_OPTIONS[0];

  const topZ = useRef(10);
  const panState = useRef<{
    active: boolean;
    sx: number;
    sy: number;
    cx: number;
    cy: number;
  }>({ active: false, sx: 0, sy: 0, cx: 0, cy: 0 });

  const dragCard = useRef<{
    id: CardId | null;
    sx: number;
    sy: number;
    cx: number;
    cy: number;
  }>({ id: null, sx: 0, sy: 0, cx: 0, cy: 0 });

  // Center the world on mount
  useEffect(() => {
    setCam({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2 - 20,
      zoom: window.innerWidth < 760 ? 0.72 : 0.96,
    });
  }, []);

  const focusCard = (id: CardId) => {
    topZ.current += 1;
    setFocused(id);
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, open: true, z: topZ.current } : c))
    );
  };

  const toggleCard = (id: CardId) => {
    const card = cards.find((c) => c.id === id);
    if (!card) return;
    if (card.open && focused === id) {
      setCards((prev) => prev.map((c) => (c.id === id ? { ...c, open: false } : c)));
    } else {
      focusCard(id);
    }
  };

  const resetAll = () => {
    setCards(INITIAL_CARDS);
    setCam({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2 - 20,
      zoom: window.innerWidth < 760 ? 0.72 : 0.96,
    });
  };

  const onViewportPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-card]")) return;
    panState.current = {
      active: true,
      sx: e.clientX,
      sy: e.clientY,
      cx: cam.x,
      cy: cam.y,
    };
  };

  const onViewportPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragCard.current.id) {
      const dx = (e.clientX - dragCard.current.sx) / cam.zoom;
      const dy = (e.clientY - dragCard.current.sy) / cam.zoom;
      const targetId = dragCard.current.id;
      setCards((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? { ...c, x: dragCard.current.cx + dx, y: dragCard.current.cy + dy }
            : c
        )
      );
      return;
    }

    if (panState.current.active) {
      setCam((prev) => ({
        ...prev,
        x: panState.current.cx + (e.clientX - panState.current.sx),
        y: panState.current.cy + (e.clientY - panState.current.sy),
      }));
    }
  };

  const onViewportPointerUp = () => {
    panState.current.active = false;
    dragCard.current.id = null;
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest(".c-card__body")) return;
    const factor = e.deltaY < 0 ? 1.07 : 0.93;
    setCam((prev) => ({
      ...prev,
      zoom: Math.min(1.6, Math.max(0.45, Number((prev.zoom * factor).toFixed(2)))),
    }));
  };

  const dockItems: { id: CardId; label: string; icon: React.ReactNode }[] = [
    { id: "about", label: "About", icon: <User size={20} /> },
    { id: "experience", label: "Experience", icon: <Briefcase size={20} /> },
    { id: "projects", label: "Projects", icon: <FolderGit2 size={20} /> },
    { id: "skills", label: "Toolbox", icon: <Cpu size={20} /> },
    { id: "terminal", label: "Terminal", icon: <Terminal size={20} /> },
    { id: "snake", label: "Snake", icon: <Gamepad2 size={20} /> },
  ];

  return (
    <div
      className="canvas-app"
      onPointerDown={onViewportPointerDown}
      onPointerMove={onViewportPointerMove}
      onPointerUp={onViewportPointerUp}
      onWheel={onWheel}
    >
      {/* Top Floating Pill */}
      <div className="c-pill">
        <Link href="/">
          <ArrowLeft size={14} /> Editorial
        </Link>
        <button
          type="button"
          onClick={() =>
            setCam((prev) => ({
              ...prev,
              x: window.innerWidth / 2,
              y: window.innerHeight / 2 - 20,
            }))
          }
        >
          <Compass size={14} /> Center
        </button>
        <button type="button" onClick={resetAll}>
          <RotateCcw size={14} /> Reset
        </button>
        <button type="button" className="on" onClick={cycleTheme}>
          <Palette size={14} /> {activeTheme.short}
        </button>
      </div>

      {/* Infinite Pan/Zoom World */}
      <div
        className="canvas-world"
        style={{
          transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.zoom})`,
        }}
      >
        <div className="canvas-grid" />

        {/* Center Hero Plaque */}
        <div
          style={{
            position: "absolute",
            left: -180,
            top: -110,
            width: 360,
            textAlign: "center",
            pointerEvents: "none",
          }}
        >
          <div
            className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-full text-xl font-bold"
            style={{
              background: "var(--accent)",
              color: "var(--accent-ink)",
              border: "2px solid var(--border)",
              boxShadow: "4px 4px 0 0 var(--shadow-ink)",
            }}
          >
            {PROFILE.initials}
          </div>
          <h1
            className="text-4xl font-bold tracking-tight"
            style={{ color: "var(--ink)" }}
          >
            {PROFILE.fullName}
          </h1>
          <p className="mt-2 text-sm" style={{ color: "var(--ink-muted)" }}>
            AI &amp; Full-Stack Developer · Drag cards or pan anywhere
          </p>
        </div>

        {/* Draggable Window Cards */}
        {cards
          .filter((c) => c.open)
          .map((card) => (
            <div
              key={card.id}
              data-card="1"
              data-focused={focused === card.id ? "1" : "0"}
              className="c-card"
              style={{
                left: card.x,
                top: card.y,
                width: card.w,
                height: card.h,
                zIndex: card.z,
              }}
              onPointerDown={() => focusCard(card.id)}
            >
              <div
                className="c-card__head"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  focusCard(card.id);
                  dragCard.current = {
                    id: card.id,
                    sx: e.clientX,
                    sy: e.clientY,
                    cx: card.x,
                    cy: card.y,
                  };
                }}
              >
                <span className="c-card__ico">{card.ico}</span>
                <span className="c-card__name">{card.title}</span>
                <button
                  type="button"
                  className="c-card__x"
                  aria-label={`Close ${card.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCards((prev) =>
                      prev.map((c) => (c.id === card.id ? { ...c, open: false } : c))
                    );
                  }}
                >
                  ×
                </button>
              </div>

              <div className="c-card__body">
                {card.id === "about" && (
                  <div className="space-y-3">
                    <p className="font-semibold" style={{ color: "var(--ink)" }}>
                      {PROFILE.role} · {PROFILE.location}
                    </p>
                    <p style={{ color: "var(--ink-muted)" }}>{PROFILE.aboutLede}</p>
                    <div className="flex flex-wrap gap-2 pt-1 text-xs font-mono">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        style={{ color: "var(--accent)", textDecoration: "underline" }}
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                )}

                {card.id === "projects" && (
                  <div className="space-y-2.5">
                    {PROJECTS.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/work/${p.slug}`}
                        className="block rounded-lg p-2.5 transition-colors"
                        style={{
                          background: "var(--surface-alt)",
                          border: "1.5px solid var(--border)",
                          textDecoration: "none",
                        }}
                      >
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span style={{ color: "var(--accent)" }}>{p.no}</span>
                          <span style={{ color: "var(--ink-subtle)" }}>{p.year}</span>
                        </div>
                        <div className="mt-0.5 font-bold" style={{ color: "var(--ink)" }}>
                          {p.title} →
                        </div>
                        <div className="text-xs" style={{ color: "var(--ink-muted)" }}>
                          {p.tagline}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {card.id === "skills" && (
                  <div className="space-y-3">
                    {SKILL_GROUPS.map((g) => (
                      <div key={g.label}>
                        <div
                          className="mb-1.5 text-[11px] font-bold uppercase tracking-wider font-mono"
                          style={{ color: "var(--accent)" }}
                        >
                          {g.label}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {g.items.map((item) => (
                            <span
                              key={item.name}
                              className="rounded px-2 py-0.5 text-xs"
                              style={{
                                background: "var(--surface-alt)",
                                border: "1px solid var(--border)",
                                color: "var(--ink-muted)",
                              }}
                            >
                              {item.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {card.id === "experience" && (
                  <div className="space-y-3">
                    {EXPERIENCES.map((exp) => (
                      <div
                        key={exp.slug}
                        className="rounded-lg p-3"
                        style={{
                          background: "var(--surface-alt)",
                          border: "1.5px solid var(--border)",
                        }}
                      >
                        <div
                          className="text-xs font-mono"
                          style={{ color: "var(--accent)" }}
                        >
                          {exp.period}
                        </div>
                        <div className="mt-0.5 font-bold">{exp.company}</div>
                        <div className="text-xs" style={{ color: "var(--ink-muted)" }}>
                          {exp.role}
                        </div>
                        <p
                          className="mt-1.5 text-xs"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          {exp.lede}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {card.id === "terminal" && <MiniTerminal />}
                {card.id === "snake" && <MiniSnake />}
              </div>
            </div>
          ))}
      </div>

      {/* macOS-style Bottom Dock */}
      <nav className="c-dock" aria-label="Workspace dock">
        <div className="c-dock__panel">
          {dockItems.map((item) => {
            const isOpen = cards.find((c) => c.id === item.id)?.open;
            return (
              <button
                key={item.id}
                type="button"
                className="c-dock__item"
                data-open={isOpen ? "1" : "0"}
                onClick={() => toggleCard(item.id)}
                aria-label={item.label}
              >
                <span className="c-dock__tip">{item.label}</span>
                <span className="c-dock__icon">{item.icon}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Zoom Controls */}
      <div className="c-zoom" aria-label="Zoom controls">
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() =>
            setCam((c) => ({ ...c, zoom: Math.max(0.45, Number((c.zoom - 0.1).toFixed(2))) }))
          }
        >
          −
        </button>
        <span className="px-2 text-xs font-mono" style={{ color: "var(--ink-muted)" }}>
          {Math.round(cam.zoom * 100)}%
        </span>
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() =>
            setCam((c) => ({ ...c, zoom: Math.min(1.6, Number((c.zoom + 0.1).toFixed(2))) }))
          }
        >
          +
        </button>
      </div>
    </div>
  );
}
