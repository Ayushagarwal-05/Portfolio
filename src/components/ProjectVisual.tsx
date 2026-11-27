import React from "react";
import type { ProjectItem } from "@/data/portfolio";

/** Bespoke theme-reactive architectural UI preview for each project card. */
export function ProjectVisual({ kind }: { kind: ProjectItem["visualKind"] }) {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 sm:p-6"
      style={{
        background:
          "radial-gradient(circle at 85% 15%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 55%), var(--canvas-base)",
        fontFamily: "var(--font-mono), ui-monospace, monospace",
      }}
    >
      {/* Subtle blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--canvas-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--canvas-grid) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {kind === "muzzle" && (
        <div className="relative z-10 flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
            <span
              className="rounded px-2 py-0.5 font-bold"
              style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
            >
              BIOMETRIC PIPELINE
            </span>
            <span style={{ color: "var(--ink-subtle)" }}>512-D · FAISS</span>
          </div>
          <div className="grid grid-cols-3 items-center gap-2 text-xs">
            <div
              className="rounded-lg p-3"
              style={{ background: "var(--surface)", border: "1.5px solid var(--border)" }}
            >
              <div style={{ color: "var(--accent)" }} className="font-bold">
                01. YOLOv8
              </div>
              <div className="mt-1 text-[11px]" style={{ color: "var(--ink-muted)" }}>
                Muzzle ROI crop & alignment
              </div>
            </div>
            <div
              className="rounded-lg p-3"
              style={{ background: "var(--surface)", border: "1.5px solid var(--accent)" }}
            >
              <div style={{ color: "var(--accent)" }} className="font-bold">
                02. ArcFace
              </div>
              <div className="mt-1 text-[11px]" style={{ color: "var(--ink-muted)" }}>
                MobileNetV3 + hard neg mining
              </div>
            </div>
            <div
              className="rounded-lg p-3"
              style={{ background: "var(--surface)", border: "1.5px solid var(--border)" }}
            >
              <div style={{ color: "var(--accent)" }} className="font-bold">
                03. FAISS
              </div>
              <div className="mt-1 text-[11px]" style={{ color: "var(--ink-muted)" }}>
                Cosine L2 ID match
              </div>
            </div>
          </div>
          <div
            className="flex items-center justify-between rounded-lg px-3 py-2 text-[11px]"
            style={{ background: "var(--surface)", border: "1.5px solid var(--border)", color: "var(--ink-muted)" }}
          >
            <span>match_score: 0.964</span>
            <span style={{ color: "var(--accent)" }}>● IDENTITY VERIFIED</span>
          </div>
        </div>
      )}

      {kind === "resqai" && (
        <div className="relative z-10 flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
            <span
              className="rounded px-2 py-0.5 font-bold"
              style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
            >
              CRISIS TRIAGE API
            </span>
            <span style={{ color: "var(--ink-subtle)" }}>GEMINI · EXPRESS</span>
          </div>
          <div
            className="rounded-lg p-3 text-xs"
            style={{ background: "var(--surface)", border: "1.5px solid var(--border)" }}
          >
            <div className="text-[10px] uppercase" style={{ color: "var(--ink-subtle)" }}>
              Natural-Language Input
            </div>
            <div className="mt-1" style={{ color: "var(--ink)" }}>
              &ldquo;Flash flooding near Sector 4 power substation...&rdquo;
            </div>
          </div>
          <div className="grid gap-1.5 text-[11px]">
            <div
              className="flex items-center justify-between rounded px-2.5 py-1.5"
              style={{ background: "var(--surface)", border: "1.5px solid var(--accent)" }}
            >
              <span>[P1] Cut grid relay & evacuate 300m zone</span>
              <span style={{ color: "var(--accent)" }} className="font-bold">
                CRITICAL
              </span>
            </div>
            <div
              className="flex items-center justify-between rounded px-2.5 py-1.5"
              style={{ background: "var(--surface)", border: "1.5px solid var(--border)", color: "var(--ink-muted)" }}
            >
              <span>[P2] Dispatch water-rescue unit</span>
              <span>HIGH</span>
            </div>
          </div>
        </div>
      )}

      {kind === "safety" && (
        <div className="relative z-10 flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
            <span
              className="rounded px-2 py-0.5 font-bold"
              style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
            >
              CCTV STREAM · SIH1605
            </span>
            <span style={{ color: "var(--accent)" }}>TOP 10 NATIONAL</span>
          </div>
          <div
            className="relative flex flex-1 items-center justify-center rounded-lg p-3"
            style={{ background: "var(--surface)", border: "1.5px solid var(--border)" }}
          >
            <div className="grid w-full grid-cols-2 gap-3 text-xs">
              <div className="rounded p-2.5" style={{ border: "1.5px dashed var(--accent)" }}>
                <div className="text-[10px]" style={{ color: "var(--accent)" }}>
                  MEDIAPIPE POSE
                </div>
                <div className="mt-1 font-bold">SOS Gesture: ACTIVE</div>
              </div>
              <div className="rounded p-2.5" style={{ border: "1.5px solid var(--border)" }}>
                <div className="text-[10px]" style={{ color: "var(--ink-subtle)" }}>
                  YOLOv8 + MOBILENETV3
                </div>
                <div className="mt-1 font-bold">Real-Time Inference</div>
              </div>
            </div>
          </div>
          <div
            className="flex items-center justify-between text-[11px]"
            style={{ color: "var(--ink-muted)" }}
          >
            <span>FastAPI Stream → React HUD</span>
            <span style={{ color: "var(--accent)" }}>● LOW LATENCY</span>
          </div>
        </div>
      )}

      {kind === "hero" && (
        <div className="relative z-10 flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
            <span
              className="rounded px-2 py-0.5 font-bold"
              style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
            >
              HERO · DESKTOP DAEMON
            </span>
            <span style={{ color: "var(--ink-subtle)" }}>MULTI-THREADED</span>
          </div>
          <div
            className="flex-1 rounded-lg p-3 text-xs leading-relaxed"
            style={{ background: "#0d0f0d", border: "1.5px solid var(--border)", color: "#d4f7d4" }}
          >
            <div style={{ color: "var(--accent)" }}>$ hero --vision --ocr --voice</div>
            <div className="mt-1.5 opacity-80">› [thread-1] YOLOv8 + OpenCV feed ready</div>
            <div className="opacity-80">› [thread-2] Tesseract screen OCR indexed</div>
            <div className="opacity-80">› [memory] Context loaded · OpenAI API</div>
            <div className="mt-1" style={{ color: "var(--accent)" }}>
              › Ready for voice or OS command_
            </div>
          </div>
        </div>
      )}

      {kind === "devaura" && (
        <div className="relative z-10 flex h-full flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
            <span
              className="rounded px-2 py-0.5 font-bold"
              style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
            >
              DAILY.DEV HACKATHON
            </span>
            <span style={{ color: "var(--ink-subtle)" }}>GPT-4O-MINI</span>
          </div>
          <div
            className="flex flex-1 items-center justify-between gap-4 rounded-lg p-4"
            style={{ background: "var(--surface)", border: "1.5px solid var(--accent)" }}
          >
            <div>
              <div className="text-[10px] uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                Generated Archetype
              </div>
              <div className="mt-1 text-base font-bold" style={{ color: "var(--ink)" }}>
                The Systems Alchemist
              </div>
              <div className="mt-1 text-[11px]" style={{ color: "var(--ink-muted)" }}>
                Ships full-stack AI tools in single hackathon sprints
              </div>
            </div>
            <div
              className="grid h-14 w-14 flex-none place-items-center rounded-xl text-lg font-bold"
              style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
            >
              ✦
            </div>
          </div>
          <div className="flex justify-between text-[11px]" style={{ color: "var(--ink-subtle)" }}>
            <span>Next.js · TypeScript</span>
            <span>Framer Motion · OpenRouter</span>
          </div>
        </div>
      )}
    </div>
  );
}
