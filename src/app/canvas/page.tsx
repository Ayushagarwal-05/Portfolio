import React from "react";
import type { Metadata } from "next";
import { CanvasWorkspace } from "@/components/CanvasWorkspace";

export const metadata: Metadata = {
  title: "Canvas — Ayush Agarwal",
  description: "Interactive desktop canvas playground for Ayush Agarwal's portfolio.",
};

export default function CanvasPage() {
  return <CanvasWorkspace />;
}
