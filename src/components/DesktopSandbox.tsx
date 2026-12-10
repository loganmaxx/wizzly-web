"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bluetooth,
  Calculator,
  Calendar as CalendarIcon,
  Check,
  Clipboard,
  Copy,
  Disc3,
  FileText,
  Headphones,
  Image as ImageIcon,
  Layers,
  MessageCircle,
  Minimize2,
  Music,
  Pause,
  Pin,
  Play,
  Plus,
  RotateCcw,
  Search,
  SkipBack,
  SkipForward,
  Sparkles,
  StickyNote,
  Timer,
  UploadCloud,
  Volume2,
  Wifi,
} from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { UI_COPY } from "@/data/translations/uiCopy";
import { DockAppSvg } from "@/components/AppIcons";

type NotchTab = "media" | "lyrics" | "timer" | "shelf" | "clip";
type NotchStyle = "notch" | "island";
type GlassStyle = "frosted" | "liquid" | "matte" | "classic";
type WidgetTheme = "glass" | "nothing-dark" | "nothing-light" | "notes-yellow";

interface DesktopSandboxProps {
  lang: Lang;
}

const SAMPLE_TRACKS = [
  {
    title: "Midnight Obsidian",
    artist: "Nujabes & Chillwave",
    accent: "from-[#2878FF]/18 via-[#31C8FF]/8 to-transparent",
    vinylAccent: "from-[#31C8FF] to-[#2878FF]",
    pillDot: "bg-[#31C8FF]",
    lyrics: [
      "Floating above the taskbar glow",
      "Every window settles smooth and slow",
      "Glass reflections catch the late-night sky",
      "One shortcut away as pixels fly",
    ],
  },
  {
    title: "Liquid Glass Horizon",
    artist: "Synthwave Studio",
    accent: "from-[#31C8FF]/20 via-[#2878FF]/10 to-transparent",
    vinylAccent: "from-[#4590FF] to-[#111D38]",
    pillDot: "bg-[#38D996]",
    lyrics: [
      "Zero clutter across the open screen",
      "Rust engine humming quiet and clean",
      "Drop a file into the upper shelf",
      "Desktop workflow built for your best self",
    ],
  },
];

const INITIAL_CLIP_ITEMS = [
  { id: "c1", text: "https://wizzly.web.id", tag: "URL", pinned: true },
  { id: "c2", text: "Alt + Space — Wizzly Spotlight", tag: "Shortcut", pinned: false },
  { id: "c3", text: "cargo build --release", tag: "CLI", pinned: false },
];

const INITIAL_SHELF_FILES = [
  { id: "s1", name: "Wizzly_0.1.7_Setup.exe", size: "7.2 MB", kind: "app" },
  { id: "s2", name: "Wallpaper_4K.png", size: "2.1 MB", kind: "img" },
  { id: "s3", name: "Notes.md", size: "14 KB", kind: "doc" },
];

const INITIAL_TODOS = [
  { id: "t1", text: "Try Depth Clock & Vinyl widget", done: true },
  { id: "t2", text: "Sync Google Calendar (.ics)", done: false },
  { id: "t3", text: "Enable Genie Effect & Win-Key", done: false },
];

const DOCK_APPS = [
  { id: "explorer", name: "File Explorer", active: true },
  { id: "edge", name: "Microsoft Edge", active: true },
  { id: "vscode", name: "VS Code", active: true },
  { id: "terminal", name: "Terminal", active: false },
  { id: "spotify", name: "Spotify", active: true },
  { id: "discord", name: "Discord", active: false },
  { id: "spotlight", name: "Spotlight", active: false },
  { id: "trash", name: "Recycle Bin", active: false },
];

function safeEvalMath(input: string): string | null {
  const cleaned = input.trim().replace(/\s+/g, "");
  if (!cleaned || !/^[0-9+\-*/().]+$/.test(cleaned) || !/[+\-*/]/.test(cleaned)) {
    return null;
  }
  try {
    const fn = new Function(`"use strict"; return (${cleaned});`);
    const result = fn();
    if (typeof result === "number" && Number.isFinite(result)) {
      return Number.isInteger(result) ? String(result) : result.toFixed(2);
    }
    return null;
  } catch {
    return null;
  }
}

export function DesktopSandbox({ lang }: DesktopSandboxProps) {
  const copy = UI_COPY[lang]?.sandbox ?? UI_COPY.en.sandbox;
  const [autoDemo, setAutoDemo] = useState(true);
  const [notchExpanded, setNotchExpanded] = useState(false);
  const [notchTab, setNotchTab] = useState<NotchTab>("media");
  const [notchStyle, setNotchStyle] = useState<NotchStyle>("notch");
  const [glassStyle, setGlassStyle] = useState<GlassStyle>("frosted");

  const [widgetsVisible, setWidgetsVisible] = useState(true);
  const [widgetTheme, setWidgetTheme] = useState<WidgetTheme>("glass");
  const [todos, setTodos] = useState(INITIAL_TODOS);
  const [memoEditorOpen, setMemoEditorOpen] = useState(false);
  const [newTodoText, setNewTodoText] = useState("");
  const [karaokeOpen, setKaraokeOpen] = useState(false);
  const [genieWindowState, setGenieWindowState] = useState<"hidden" | "open" | "minimized">(
    "hidden"
  );

  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const [clipItems, setClipItems] = useState(INITIAL_CLIP_ITEMS);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [liveToast, setLiveToast] = useState<
    null | { kind: "bluetooth" | "whatsapp" | "volume"; title: string; subtitle: string }
  >(null);

  const [bouncingId, setBouncingId] = useState<string | null>(null);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightQuery, setSpotlightQuery] = useState("128 * 4");
  const [mixerOpen, setMixerOpen] = useState(false);
  const [appVolumes, setAppVolumes] = useState({
    Spotify: 76,
    Browser: 58,
    Discord: 85,
  });

  const track = SAMPLE_TRACKS[trackIndex];

  const stopAutoDemo = () => {
    if (autoDemo) setAutoDemo(false);
  };

  useEffect(() => {
    if (!autoDemo) return;
    let step = 0;
    const sequence = () => {
      step = (step + 1) % 6;
      if (step === 0) {
        setLiveToast(null);
        setSpotlightOpen(false);
        setNotchExpanded(false);
      } else if (step === 1) {
        setNotchExpanded(true);
        setNotchTab("media");
      } else if (step === 2) {
        setNotchTab("lyrics");
      } else if (step === 3) {
        setNotchExpanded(false);
        setLiveToast({
          kind: "bluetooth",
          title: "AirPods Pro Connected",
          subtitle: "Battery 92% • Bluetooth Audio",
        });
      } else if (step === 4) {
        setLiveToast(null);
        setNotchExpanded(true);
        setNotchTab("shelf");
      } else if (step === 5) {
        setNotchTab("clip");
      }
    };
    const id = setInterval(sequence, 3600);
    return () => clearInterval(id);
  }, [autoDemo]);

  const triggerToast = (kind: "bluetooth" | "whatsapp" | "volume") => {
    stopAutoDemo();
    setNotchExpanded(false);
    if (kind === "bluetooth") {
      setLiveToast({
        kind,
        title: "AirPods Pro Connected",
        subtitle: "Battery 92% • Bluetooth Audio",
      });
    } else if (kind === "whatsapp") {
      setLiveToast({
        kind,
        title: "WhatsApp • Raka",
        subtitle: lang === "id" ? "Update v0.1.7-nya mantap!" : "v0.1.7 update feels super smooth!",
      });
    } else {
      setLiveToast({
        kind,
        title: "Volume 75%",
        subtitle: "Speakers (Realtek Audio)",
      });
    }
    setTimeout(() => {
      setLiveToast(null);
    }, 3200);
  };

  const handleDockClick = (id: string) => {
    stopAutoDemo();
    setBouncingId(id);
    setTimeout(() => setBouncingId(null), 500);
    if (id === "spotlight") {
      setMixerOpen(false);
      setGenieWindowState("hidden");
      setSpotlightOpen((v) => !v);
    } else if (id === "spotify") {
      setSpotlightOpen(false);
      setNotchTab("media");
      setNotchExpanded(true);
    } else if (id === "vscode") {
      setSpotlightOpen(false);
      setGenieWindowState((prev) => (prev === "open" ? "minimized" : "open"));
    }
  };

  const triggerGenieDemo = () => {
    stopAutoDemo();
    setSpotlightOpen(false);
    setMixerOpen(false);
    setKaraokeOpen(false);
    setGenieWindowState((prev) => (prev === "open" ? "minimized" : "open"));
  };

  const handleCopyClip = (id: string, text: string) => {
    stopAutoDemo();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const togglePinClip = (id: string) => {
    stopAutoDemo();
    setClipItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, pinned: !item.pinned } : item))
    );
  };

  const toggleTodo = (id: string) => {
    stopAutoDemo();
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTodoText.trim();
    if (!trimmed) return;
    stopAutoDemo();
    setTodos((prev) => [...prev.slice(-3), { id: `t-${Date.now()}`, text: trimmed, done: false }]);
    setNewTodoText("");
    setMemoEditorOpen(false);
  };

  const dockGlassClass = useMemo(() => {
    switch (glassStyle) {
      case "liquid":
        return "bg-gradient-to-b from-[#31C8FF]/18 via-[#1B2B49]/75 to-[#080F24]/90 border-[#31C8FF]/30 shadow-[0_14px_36px_rgba(2,6,18,0.65),inset_0_1px_1px_rgba(245,248,255,0.28)]";
      case "matte":
        return "bg-[#111D38]/95 border-[#263957] shadow-[0_14px_34px_rgba(2,6,18,0.7)]";
      case "classic":
        return "bg-[#080F24]/90 border-[#263957] shadow-[0_12px_30px_rgba(2,6,18,0.6)]";
      case "frosted":
      default:
        return "bg-[#1B2B49]/65 border-[#F5F8FF]/18 shadow-[0_14px_36px_rgba(2,6,18,0.6),inset_0_1px_0_rgba(245,248,255,0.18)] backdrop-blur-2xl";
    }
  }, [glassStyle]);

  const cardSurfaceClass = useMemo(() => {
    switch (widgetTheme) {
      case "nothing-dark":
        return "border-[#263957] bg-[#080F24]/92 text-[#F5F8FF]";
      case "nothing-light":
        return "border-[#D9E2F0] bg-[#F4F7FC]/95 text-[#101D36]";
      case "notes-yellow":
        return "border-[#FFBD59]/45 bg-gradient-to-b from-[#FFF3D6] to-[#FFE2A8] text-[#3B2606]";
      case "glass":
      default:
        return "border-[#F5F8FF]/14 bg-[#111D38]/70 text-[#F5F8FF] backdrop-blur-xl";
    }
  }, [widgetTheme]);

  const mathResult = useMemo(() => safeEvalMath(spotlightQuery), [spotlightQuery]);
  const filteredApps = useMemo(() => {
    const q = spotlightQuery.trim().toLowerCase();
    if (!q) return DOCK_APPS.slice(0, 4);
    return DOCK_APPS.filter((a) => a.name.toLowerCase().includes(q)).slice(0, 4);
  }, [spotlightQuery]);

  return (
    <div className="w-full">
      {/* Unified Studio Frame */}
      <div className="surface-card overflow-hidden rounded-[26px] p-2.5 sm:rounded-[30px] sm:p-3.5">
        {/* Clean Interactive Action Header */}
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                stopAutoDemo();
                setNotchExpanded((v) => !v);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
                notchExpanded
                  ? "border-[#2878FF] bg-[#2878FF] text-white shadow-[0_6px_16px_-6px_rgba(40,120,255,0.7)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 text-[var(--text-primary)] hover:border-[#2878FF]/45"
              }`}
            >
              <Music className="h-3 w-3" />
              {notchExpanded ? copy.collapseNotch : copy.expandNotch}
            </button>

            <button
              type="button"
              onClick={triggerGenieDemo}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
                genieWindowState === "open"
                  ? "border-[#159EDB] bg-[#159EDB] text-white dark:border-[#31C8FF] dark:bg-[#31C8FF] dark:text-[#080F24]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Minimize2 className="h-3 w-3" />
              Genie
            </button>

            <button
              type="button"
              onClick={() => {
                stopAutoDemo();
                setGenieWindowState("hidden");
                setSpotlightOpen(false);
                setKaraokeOpen((v) => !v);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
                karaokeOpen
                  ? "border-[#2878FF] bg-[#2878FF] text-white"
                  : "border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Sparkles className="h-3 w-3" />
              Karaoke
            </button>

            <button
              type="button"
              onClick={() => triggerToast("bluetooth")}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-3 py-1.5 text-[11px] font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Bluetooth className="h-3 w-3" />
              TWS
            </button>

            <button
              type="button"
              onClick={() => triggerToast("whatsapp")}
              className="hidden items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-3 py-1.5 text-[11px] font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:inline-flex"
            >
              <MessageCircle className="h-3 w-3" />
              Chat
            </button>

            <button
              type="button"
              onClick={() => {
                stopAutoDemo();
                setMixerOpen(false);
                setGenieWindowState("hidden");
                setKaraokeOpen(false);
                setSpotlightOpen((v) => !v);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                spotlightOpen
                  ? "border-[#2878FF] bg-[#2878FF] text-white"
                  : "border-[#2878FF]/25 bg-[#2878FF]/10 text-[#2878FF] hover:bg-[#2878FF]/16 dark:border-[#31C8FF]/25 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF] dark:hover:bg-[#31C8FF]/20"
              }`}
            >
              <Search className="h-3 w-3" />
              Alt+Space
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAutoDemo((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
              autoDemo
                ? "border-[#159B68]/35 bg-[#159B68]/10 text-[#159B68] dark:border-[#38D996]/35 dark:bg-[#38D996]/12 dark:text-[#38D996]"
                : "border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                autoDemo ? "bg-[#159B68] dark:bg-[#38D996]" : "bg-[var(--text-muted)]"
              }`}
            />
            {autoDemo ? "Auto Demo" : "Manual"}
          </button>
        </div>

        {/* Simulated Windows Desktop Canvas (3-Zone Zero-Overlap Architecture) */}
        <div
          className="relative h-[500px] w-full overflow-hidden rounded-[20px] border border-[#263957] bg-[#080F24] text-[#F5F8FF] shadow-[inset_0_1px_0_rgba(245,248,255,0.08)] sm:h-[545px]"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 50% at 15% 20%, rgba(49, 200, 255, 0.20), transparent 58%), radial-gradient(ellipse 56% 50% at 85% 75%, rgba(40, 120, 255, 0.24), transparent 58%), radial-gradient(ellipse 42% 36% at 50% 42%, rgba(69, 144, 255, 0.10), transparent 64%), linear-gradient(165deg, #0D1836 0%, #080F24 58%, #0E1B3A 100%)",
          }}
        >
          {/* Desktop 3-Column Spatial Grid: Left Rail | Clear Center Runway | Right Rail */}
          <div className="relative z-10 flex h-full w-full justify-between px-4 pb-24 pt-5 sm:px-6">
            {/* LEFT RAIL: Depth Clock + Vinyl Widget (stays completely clear of center Notch) */}
            <AnimatePresence>
              {widgetsVisible && (
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.24 }}
                  className="hidden w-[238px] shrink-0 flex-col justify-between lg:flex xl:w-[258px]"
                >
                  {/* Depth Clock */}
                  <div className="select-none pt-1">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#AAB9D4]">
                      Tuesday, Dec 1
                    </p>
                    <p className="mt-0.5 bg-gradient-to-b from-[#F5F8FF] via-[#F5F8FF]/95 to-[#AAB9D4]/60 bg-clip-text text-6xl font-bold tracking-tight text-transparent tabular-nums">
                      09:41
                    </p>
                  </div>

                  {/* Vinyl Turntable Widget */}
                  <div
                    className={`rounded-2xl border p-3.5 shadow-xl transition-colors ${
                      widgetTheme === "notes-yellow"
                        ? "border-[#F5F8FF]/14 bg-[#111D38]/75 text-[#F5F8FF] backdrop-blur-xl"
                        : cardSurfaceClass
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[9px] uppercase tracking-wider opacity-60">
                        Vinyl Widget
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38D996]" />
                    </div>

                    <div className="mt-2.5 flex items-center gap-3">
                      <div
                        className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#263957] bg-gradient-to-br from-[#1B2B49] via-[#111D38] to-[#080F24] shadow-lg ${
                          isPlaying ? "animate-spin-slow" : ""
                        }`}
                      >
                        <div
                          className={`flex h-4.5 w-4.5 items-center justify-center rounded-full bg-gradient-to-br ${track.vinylAccent}`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#080F24]" />
                        </div>
                        <Disc3 className="pointer-events-none absolute inset-0 h-full w-full text-white/10" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold">{track.title}</p>
                        <p className="truncate text-[10px] opacity-65">{track.artist}</p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="h-1 flex-1 overflow-hidden rounded-full bg-current/15">
                        <div className="h-full w-2/5 rounded-full bg-[#31C8FF]" />
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label="Previous track on vinyl"
                          onClick={() => {
                            stopAutoDemo();
                            setTrackIndex((i) => (i === 0 ? SAMPLE_TRACKS.length - 1 : i - 1));
                          }}
                          className="rounded p-0.5 opacity-70 hover:opacity-100"
                        >
                          <SkipBack className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          aria-label={isPlaying ? "Pause vinyl" : "Play vinyl"}
                          onClick={() => {
                            stopAutoDemo();
                            setIsPlaying((p) => !p);
                          }}
                          className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2878FF] text-white transition hover:bg-[#4590FF]"
                        >
                          {isPlaying ? (
                            <Pause className="h-2.5 w-2.5" />
                          ) : (
                            <Play className="ml-0.5 h-2.5 w-2.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          aria-label="Next track on vinyl"
                          onClick={() => {
                            stopAutoDemo();
                            setTrackIndex((i) => (i + 1) % SAMPLE_TRACKS.length);
                          }}
                          className="rounded p-0.5 opacity-70 hover:opacity-100"
                        >
                          <SkipForward className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* CENTER RUNWAY: Exclusively for Notch, Karaoke, Genie & Spotlight (ZERO widget collision!) */}
            <div className="relative flex flex-1 flex-col items-center px-2">
              {/* Top-Center Interactive Wizzly Notch / Island */}
              <div
                className={`relative z-30 -mt-5 flex w-full justify-center transition-all duration-300 ${
                  notchStyle === "island" ? "pt-3" : "pt-0"
                }`}
              >
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className={`relative overflow-hidden border border-[#F5F8FF]/16 bg-gradient-to-b from-[#0E1833] to-[#060C1D] text-[#F5F8FF] shadow-[0_18px_48px_rgba(2,6,18,0.85),inset_0_1px_0_rgba(245,248,255,0.12)] ${
                    notchStyle === "island"
                      ? notchExpanded
                        ? "w-full max-w-[430px] rounded-[24px]"
                        : "w-auto rounded-full"
                      : notchExpanded
                        ? "w-full max-w-[430px] rounded-b-[24px] border-t-0"
                        : "w-auto rounded-b-2xl border-t-0"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${track.accent} opacity-75 transition-opacity duration-300`}
                  />

                  {!notchExpanded ? (
                    <button
                      type="button"
                      onClick={() => {
                        stopAutoDemo();
                        setNotchExpanded(true);
                      }}
                      className="relative z-10 flex items-center gap-3 px-4 py-2 text-left"
                    >
                      {liveToast ? (
                        <div className="flex items-center gap-2.5">
                          {liveToast.kind === "bluetooth" && (
                            <Headphones className="h-4 w-4 text-[#31C8FF]" />
                          )}
                          {liveToast.kind === "whatsapp" && (
                            <MessageCircle className="h-4 w-4 text-[#38D996]" />
                          )}
                          {liveToast.kind === "volume" && (
                            <Volume2 className="h-4 w-4 text-[#F5F8FF]" />
                          )}
                          <div>
                            <p className="text-xs font-semibold leading-tight text-[#F5F8FF]">
                              {liveToast.title}
                            </p>
                            <p className="text-[10px] text-[#AAB9D4]">{liveToast.subtitle}</p>
                          </div>
                        </div>
                      ) : (
                        <>
                          <span className={`h-2 w-2 rounded-full ${track.pillDot}`} />
                          <span className="max-w-[140px] truncate text-xs font-medium text-[#F5F8FF]">
                            {track.title}
                          </span>
                          <div className="flex h-3.5 items-end gap-0.5">
                            <span className="animate-eq-1 h-3.5 w-0.5 rounded-full bg-[#31C8FF]" />
                            <span className="animate-eq-2 h-3.5 w-0.5 rounded-full bg-[#4590FF]" />
                            <span className="animate-eq-3 h-3.5 w-0.5 rounded-full bg-[#38D996]" />
                            <span className="animate-eq-4 h-3.5 w-0.5 rounded-full bg-[#31C8FF]" />
                          </div>
                        </>
                      )}
                    </button>
                  ) : (
                    <div className="relative z-10 p-3.5 sm:p-4">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1">
                          {(
                            [
                              { id: "media", label: "Media", icon: Music },
                              { id: "lyrics", label: "Lyrics", icon: Sparkles },
                              { id: "timer", label: "Timer", icon: Timer },
                              { id: "shelf", label: "Shelf", icon: UploadCloud },
                              { id: "clip", label: "Clip", icon: Clipboard },
                            ] as const
                          ).map(({ id, label, icon: Icon }) => (
                            <button
                              key={id}
                              type="button"
                              onClick={() => {
                                stopAutoDemo();
                                setNotchTab(id);
                              }}
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                                notchTab === id
                                  ? "bg-[#2878FF] text-white"
                                  : "text-[#AAB9D4] hover:bg-white/10 hover:text-white"
                              }`}
                            >
                              <Icon className="h-3 w-3" />
                              {label}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            stopAutoDemo();
                            setNotchExpanded(false);
                          }}
                          className="rounded-full bg-[#1B2B49] px-2.5 py-0.5 text-[10px] font-medium text-[#AAB9D4] hover:text-white"
                        >
                          {copy.pillBtn}
                        </button>
                      </div>

                      <AnimatePresence mode="wait">
                        {notchTab === "media" && (
                          <motion.div
                            key="media"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.16 }}
                            className="flex items-center gap-3.5"
                          >
                            <div
                              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#263957] bg-gradient-to-br from-[#2878FF] to-[#111D38] shadow-lg ${
                                isPlaying ? "animate-spin-slow" : ""
                              }`}
                            >
                              <Music className="h-4.5 w-4.5 text-white" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-[#F5F8FF]">
                                {track.title}
                              </p>
                              <p className="truncate text-xs text-[#AAB9D4]">{track.artist}</p>
                              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/15">
                                <div className="h-full w-2/5 rounded-full bg-[#31C8FF]" />
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                aria-label="Previous track"
                                onClick={() => {
                                  stopAutoDemo();
                                  setTrackIndex((i) => (i === 0 ? SAMPLE_TRACKS.length - 1 : i - 1));
                                }}
                                className="rounded-full p-1.5 text-[#AAB9D4] hover:bg-white/10 hover:text-white"
                              >
                                <SkipBack className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                aria-label={isPlaying ? "Pause" : "Play"}
                                onClick={() => {
                                  stopAutoDemo();
                                  setIsPlaying((p) => !p);
                                }}
                                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2878FF] text-white transition hover:bg-[#4590FF]"
                              >
                                {isPlaying ? (
                                  <Pause className="h-4 w-4" />
                                ) : (
                                  <Play className="ml-0.5 h-4 w-4" />
                                )}
                              </button>
                              <button
                                type="button"
                                aria-label="Next track"
                                onClick={() => {
                                  stopAutoDemo();
                                  setTrackIndex((i) => (i + 1) % SAMPLE_TRACKS.length);
                                }}
                                className="rounded-full p-1.5 text-[#AAB9D4] hover:bg-white/10 hover:text-white"
                              >
                                <SkipForward className="h-4 w-4" />
                              </button>
                            </div>
                          </motion.div>
                        )}

                        {notchTab === "lyrics" && (
                          <motion.div
                            key="lyrics"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.16 }}
                            className="space-y-1.5 py-1 text-center"
                          >
                            {track.lyrics.map((line, i) => (
                              <p
                                key={line}
                                className={`text-xs font-medium ${
                                  i === 1 ? "text-[#31C8FF]" : "text-[#8496B7]"
                                }`}
                              >
                                {line}
                              </p>
                            ))}
                            <div className="pt-1">
                              <button
                                type="button"
                                onClick={() => {
                                  stopAutoDemo();
                                  setKaraokeOpen((v) => !v);
                                }}
                                className="inline-flex items-center gap-1 rounded-full border border-[#263957] bg-[#1B2B49] px-3 py-0.5 text-[10px] font-medium text-[#F5F8FF] hover:border-[#31C8FF]/50"
                              >
                                <Sparkles className="h-2.5 w-2.5 text-[#31C8FF]" />
                                {copy.popKaraoke}
                              </button>
                            </div>
                          </motion.div>
                        )}

                        {notchTab === "timer" && <IsolatedPomodoroTab onInteract={stopAutoDemo} />}

                        {notchTab === "shelf" && (
                          <motion.div
                            key="shelf"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.16 }}
                            className="grid grid-cols-3 gap-2"
                          >
                            {INITIAL_SHELF_FILES.map((file) => (
                              <div
                                key={file.id}
                                className="rounded-xl border border-[#263957] bg-[#111D38]/75 p-2 text-left transition hover:-translate-y-0.5 hover:border-[#31C8FF]/45"
                              >
                                {file.kind === "img" ? (
                                  <ImageIcon className="mb-1 h-4 w-4 text-[#31C8FF]" />
                                ) : (
                                  <FileText className="mb-1 h-4 w-4 text-[#4590FF]" />
                                )}
                                <p className="truncate text-[11px] font-medium text-[#F5F8FF]">
                                  {file.name}
                                </p>
                                <p className="font-mono text-[10px] text-[#8496B7]">{file.size}</p>
                              </div>
                            ))}
                          </motion.div>
                        )}

                        {notchTab === "clip" && (
                          <motion.div
                            key="clip"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.16 }}
                            className="space-y-1.5"
                          >
                            {clipItems.map((item) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between gap-2 rounded-xl border border-[#263957] bg-[#111D38]/75 px-2.5 py-1.5"
                              >
                                <p className="min-w-0 flex-1 truncate font-mono text-[11px] text-[#F5F8FF]">
                                  {item.text}
                                </p>
                                <span className="rounded bg-[#1B2B49] px-1.5 py-0.5 text-[9px] text-[#AAB9D4]">
                                  {item.tag}
                                </span>
                                <button
                                  type="button"
                                  aria-label="Pin clipboard item"
                                  onClick={() => togglePinClip(item.id)}
                                  className={`rounded p-1 transition ${
                                    item.pinned ? "text-[#31C8FF]" : "text-[#8496B7] hover:text-white"
                                  }`}
                                >
                                  <Pin className="h-3 w-3" />
                                </button>
                                <button
                                  type="button"
                                  aria-label="Copy clipboard item"
                                  onClick={() => handleCopyClip(item.id, item.text)}
                                  className="rounded bg-[#1B2B49] p-1 text-[#F5F8FF] hover:bg-[#2878FF]"
                                >
                                  {copiedId === item.id ? (
                                    <Check className="h-3 w-3 text-[#38D996]" />
                                  ) : (
                                    <Copy className="h-3 w-3" />
                                  )}
                                </button>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Mobile / Tablet Compact Fallback Clock + Widgets (only shown below lg when Notch is collapsed so zero overlap!) */}
              {widgetsVisible && !notchExpanded && genieWindowState !== "open" && !spotlightOpen && (
                <div className="mt-6 flex w-full max-w-md flex-col items-center gap-3 lg:hidden">
                  <div className="text-center select-none">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#AAB9D4]">
                      Tuesday, Dec 1
                    </p>
                    <p className="bg-gradient-to-b from-[#F5F8FF] to-[#AAB9D4]/65 bg-clip-text text-5xl font-bold tracking-tight text-transparent tabular-nums">
                      09:41
                    </p>
                  </div>
                  <div
                    className={`w-full rounded-2xl border p-3.5 shadow-xl ${cardSurfaceClass}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider opacity-75">
                        <StickyNote className="h-3 w-3" /> Sticky To-Do
                      </span>
                      <span className="font-mono text-[9px] opacity-60">Direct2D</span>
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {todos.slice(0, 2).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleTodo(item.id)}
                          className="flex w-full items-center gap-2 text-left text-[11px]"
                        >
                          <span
                            className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${
                              item.done
                                ? "border-[#38D996] bg-[#38D996] text-[#080F24]"
                                : "border-current/35"
                            }`}
                          >
                            {item.done && <Check className="h-2.5 w-2.5" />}
                          </span>
                          <span className={`truncate ${item.done ? "line-through opacity-50" : ""}`}>
                            {item.text}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Center Open Stage for Genie / Karaoke / Spotlight */}
              <div className="relative flex w-full flex-1 items-center justify-center">
                <AnimatePresence>
                  {karaokeOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.94, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="z-20 w-full max-w-[340px] rounded-2xl border border-[#263957] bg-[#080F24]/85 px-4 py-3 text-center shadow-2xl backdrop-blur-xl"
                    >
                      <div className="mb-1 flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-[#AAB9D4]">
                        <span>Floating Karaoke • 8-Way Resize</span>
                        <button
                          type="button"
                          onClick={() => setKaraokeOpen(false)}
                          className="rounded px-1.5 py-0.5 text-[#AAB9D4] hover:bg-white/10 hover:text-white"
                        >
                          ×
                        </button>
                      </div>
                      <p className="text-xs text-[#8496B7]">{track.lyrics[0]}</p>
                      <p className="my-0.5 text-sm font-semibold text-[#31C8FF]">{track.lyrics[1]}</p>
                      <p className="text-xs text-[#8496B7]">{track.lyrics[2]}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {genieWindowState === "open" && (
                    <motion.div
                      initial={{ opacity: 0, scaleX: 0.14, scaleY: 0.12, y: 180, x: -40, skewX: 16 }}
                      animate={{ opacity: 1, scaleX: 1, scaleY: 1, y: 0, x: 0, skewX: 0 }}
                      exit={{ opacity: 0, scaleX: 0.14, scaleY: 0.1, y: 190, x: -40, skewX: -18 }}
                      transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
                      className="z-30 w-full max-w-[340px] overflow-hidden rounded-2xl border border-[#263957] bg-[#111D38]/95 shadow-2xl"
                    >
                      <div className="flex items-center justify-between border-b border-[#263957] bg-[#1B2B49]/60 px-3.5 py-2">
                        <span className="text-xs font-semibold text-[#F5F8FF]">
                          VS Code — Genie Effect
                        </span>
                        <button
                          type="button"
                          onClick={() => setGenieWindowState("minimized")}
                          aria-label="Minimize with Genie Effect"
                          className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2878FF]/25 text-xs font-bold text-[#31C8FF] hover:bg-[#2878FF] hover:text-white"
                        >
                          −
                        </button>
                      </div>
                      <div className="space-y-2 p-4 text-left">
                        <p className="font-mono text-[11px] text-[#31C8FF]">
                          native_ui/genie.rs • Direct3D11 + VSync
                        </p>
                        <p className="text-xs leading-relaxed text-[#AAB9D4]">
                          {copy.genieHint}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {spotlightOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="z-40 w-full max-w-[380px] rounded-2xl border border-[#263957] bg-[#111D38]/95 p-3 shadow-2xl backdrop-blur-xl"
                    >
                      <div className="flex items-center gap-2.5 border-b border-[#263957] pb-2.5">
                        <Search className="h-4 w-4 text-[#31C8FF]" />
                        <input
                          type="text"
                          value={spotlightQuery}
                          onChange={(e) => setSpotlightQuery(e.target.value)}
                          placeholder="128 * 4..."
                          className="w-full bg-transparent text-sm text-[#F5F8FF] placeholder:text-[#8496B7] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setSpotlightOpen(false)}
                          className="rounded bg-[#1B2B49] px-1.5 py-0.5 font-mono text-[10px] text-[#AAB9D4]"
                        >
                          ESC
                        </button>
                      </div>
                      <div className="mt-2 space-y-1">
                        {mathResult && (
                          <div className="flex items-center justify-between rounded-xl bg-[#2878FF]/16 px-3 py-2">
                            <div className="flex items-center gap-2">
                              <Calculator className="h-4 w-4 text-[#31C8FF]" />
                              <span className="text-xs text-[#F5F8FF]">{spotlightQuery}</span>
                            </div>
                            <span className="font-mono text-sm font-semibold text-[#31C8FF]">
                              = {mathResult}
                            </span>
                          </div>
                        )}
                        {filteredApps.map((app) => (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => {
                              setSpotlightOpen(false);
                              handleDockClick(app.id);
                            }}
                            className="flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left hover:bg-[#1B2B49]"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="h-6 w-6 overflow-hidden rounded-lg">
                                <DockAppSvg id={app.id} />
                              </span>
                              <span className="text-xs font-medium text-[#F5F8FF]">{app.name}</span>
                            </div>
                            <span className="font-mono text-[10px] text-[#8496B7]">Open</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* RIGHT RAIL: Calendar (.ics) + Sticky To-Do (stays completely clear of center Notch) */}
            <AnimatePresence>
              {widgetsVisible && (
                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.24 }}
                  className="hidden w-[238px] shrink-0 flex-col justify-between gap-3 lg:flex xl:w-[258px]"
                >
                  {/* Calendar Widget */}
                  <div
                    className={`rounded-2xl border p-3.5 shadow-xl transition-colors ${
                      widgetTheme === "notes-yellow"
                        ? "border-[#F5F8FF]/14 bg-[#111D38]/75 text-[#F5F8FF] backdrop-blur-xl"
                        : cardSurfaceClass
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider opacity-85">
                        <CalendarIcon className="h-3 w-3 text-[#FF647C]" /> Dec 2026
                      </span>
                      <span className="rounded bg-current/10 px-1.5 py-0.5 font-mono text-[9px] opacity-75">
                        .ics Sync
                      </span>
                    </div>

                    <div className="grid grid-cols-7 gap-0.5 text-center text-[9px] tabular-nums opacity-85">
                      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                        <span key={i} className="font-semibold opacity-45">
                          {d}
                        </span>
                      ))}
                      {[30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((day, idx) => (
                        <span
                          key={idx}
                          className={`rounded-full py-0.5 ${
                            idx === 1
                              ? "bg-[#2878FF] font-bold text-white"
                              : idx === 0
                                ? "opacity-30"
                                : ""
                          }`}
                        >
                          {day}
                        </span>
                      ))}
                    </div>

                    <div className="mt-2.5 space-y-1.5 border-t border-current/12 pt-2">
                      <div className="flex items-center justify-between rounded-lg bg-current/[0.08] px-2 py-1 text-[10px]">
                        <span className="font-semibold">Wizzly v0.1.7</span>
                        <span className="font-mono text-[9px] opacity-70">09:00</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-current/[0.06] px-2 py-1 text-[10px]">
                        <span className="font-semibold">Design Review</span>
                        <span className="font-mono text-[9px] opacity-70">19:30</span>
                      </div>
                    </div>
                  </div>

                  {/* Sticky Memo & To-Do Widget */}
                  <div
                    className={`rounded-2xl border p-3.5 shadow-xl transition-colors ${cardSurfaceClass}`}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider opacity-80">
                        <StickyNote className="h-3 w-3" /> Sticky To-Do
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          stopAutoDemo();
                          setMemoEditorOpen((v) => !v);
                        }}
                        title="Quick Editor Popover"
                        className="inline-flex items-center gap-0.5 rounded bg-current/10 px-1.5 py-0.5 text-[9px] font-semibold transition hover:bg-current/20"
                      >
                        <Plus className="h-2.5 w-2.5" /> Edit
                      </button>
                    </div>

                    {memoEditorOpen ? (
                      <form onSubmit={handleAddTodo} className="mt-2 space-y-1.5">
                        <input
                          type="text"
                          value={newTodoText}
                          onChange={(e) => setNewTodoText(e.target.value)}
                          placeholder={copy.addTodoPlaceholder}
                          className="w-full rounded-lg border border-current/20 bg-black/15 px-2 py-1 text-[11px] placeholder:opacity-60 focus:outline-none"
                        />
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => setMemoEditorOpen(false)}
                            className="rounded px-2 py-0.5 text-[10px] opacity-70 hover:opacity-100"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="rounded bg-[#2878FF] px-2 py-0.5 text-[10px] font-semibold text-white"
                          >
                            Add
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="space-y-1.5">
                        {todos.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleTodo(item.id)}
                            className="flex w-full items-center gap-2 text-left text-[11px] transition hover:opacity-90"
                          >
                            <span
                              className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${
                                item.done
                                  ? "border-[#38D996] bg-[#38D996] text-[#080F24]"
                                  : "border-current/35"
                              }`}
                            >
                              {item.done && <Check className="h-2.5 w-2.5" />}
                            </span>
                            <span
                              className={`truncate ${item.done ? "line-through opacity-50" : ""}`}
                            >
                              {item.text}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Per-App Volume Mixer Popover */}
          <AnimatePresence>
            {mixerOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.15 }}
                className="absolute bottom-24 right-4 z-40 w-64 rounded-2xl border border-[#263957] bg-[#111D38]/95 p-3.5 shadow-2xl backdrop-blur-xl sm:right-8"
              >
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#F5F8FF]">Per-App Mixer</span>
                  <button
                    type="button"
                    onClick={() => setMixerOpen(false)}
                    className="text-xs text-[#AAB9D4] hover:text-white"
                  >
                    ×
                  </button>
                </div>
                <div className="space-y-2.5">
                  {Object.entries(appVolumes).map(([app, val]) => (
                    <div key={app} className="space-y-1">
                      <div className="flex justify-between text-[11px] text-[#AAB9D4]">
                        <span>{app}</span>
                        <span className="font-mono tabular-nums">{val}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={val}
                        onChange={(e) =>
                          setAppVolumes((prev) => ({
                            ...prev,
                            [app]: Number(e.target.value),
                          }))
                        }
                        className="h-1 w-full cursor-pointer accent-[#2878FF]"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Zero-Re-Render macOS Magnification Dock */}
          <ZeroRerenderDock
            dockGlassClass={dockGlassClass}
            bouncingId={bouncingId}
            onAppClick={handleDockClick}
            onToggleMixer={() => {
              stopAutoDemo();
              setSpotlightOpen(false);
              setMixerOpen((v) => !v);
            }}
          />
        </div>

        {/* Clean Studio Customization Footer Strip (Appearance controls neatly organized) */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex flex-wrap items-center gap-2">
            {/* Notch Shape */}
            <div className="flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 p-0.5">
              {(["notch", "island"] as const).map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => {
                    stopAutoDemo();
                    setNotchStyle(style);
                  }}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize transition ${
                    notchStyle === style
                      ? "bg-[#2878FF] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>

            {/* Dock Material */}
            <div className="flex items-center gap-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 p-0.5">
              {(["frosted", "liquid", "matte", "classic"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    stopAutoDemo();
                    setGlassStyle(g);
                  }}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize transition ${
                    glassStyle === g
                      ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm dark:bg-[#1B2B49] dark:text-[#F5F8FF]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Widget Visibility & Theme */}
            <button
              type="button"
              onClick={() => {
                stopAutoDemo();
                setWidgetsVisible((v) => !v);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition ${
                widgetsVisible
                  ? "border-[#2878FF]/35 bg-[#2878FF]/10 text-[#2878FF] dark:border-[#31C8FF]/35 dark:bg-[#31C8FF]/12 dark:text-[#31C8FF]"
                  : "border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Layers className="h-3 w-3" />
              Widgets
            </button>

            {widgetsVisible && (
              <div className="hidden items-center gap-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 p-0.5 sm:flex">
                {(
                  [
                    { id: "glass", label: "Glass" },
                    { id: "nothing-dark", label: "Dark" },
                    { id: "nothing-light", label: "Light" },
                    { id: "notes-yellow", label: "Yellow" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      stopAutoDemo();
                      setWidgetTheme(t.id);
                    }}
                    className={`rounded-full px-2 py-1 text-[10px] font-semibold transition ${
                      widgetTheme === t.id
                        ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm dark:bg-[#1B2B49] dark:text-[#F5F8FF]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="mt-3 text-center font-mono text-[11px] text-[var(--text-muted)]">
        {copy.hint}
      </p>
    </div>
  );
}

function IsolatedPomodoroTab({ onInteract }: { onInteract: () => void }) {
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(true);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setTimerSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const mins = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
  const secs = String(timerSeconds % 60).padStart(2, "0");

  return (
    <motion.div
      key="timer"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.16 }}
      className="flex flex-wrap items-center justify-between gap-3"
    >
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-[#AAB9D4]">
          Pomodoro Focus
        </p>
        <p className="font-mono text-2xl font-bold tabular-nums text-[#F5F8FF]">
          {mins}:{secs}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {[
          { label: "5m", sec: 5 * 60 },
          { label: "25m", sec: 25 * 60 },
          { label: "50m", sec: 50 * 60 },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              onInteract();
              setTimerRunning(false);
              setTimerSeconds(preset.sec);
            }}
            className="rounded-lg border border-[#263957] bg-[#111D38] px-2 py-1 text-xs text-[#AAB9D4] hover:border-[#31C8FF]/50 hover:text-white"
          >
            {preset.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            onInteract();
            setTimerRunning((r) => !r);
          }}
          className="rounded-lg bg-[#2878FF] px-3 py-1 text-xs font-semibold text-white hover:bg-[#4590FF]"
        >
          {timerRunning ? "Pause" : "Start"}
        </button>
        <button
          type="button"
          aria-label="Reset timer"
          onClick={() => {
            onInteract();
            setTimerRunning(false);
            setTimerSeconds(25 * 60);
          }}
          className="rounded-lg bg-[#1B2B49] p-1.5 text-[#F5F8FF] hover:bg-[#263957]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

function ZeroRerenderDock({
  dockGlassClass,
  bouncingId,
  onAppClick,
  onToggleMixer,
}: {
  dockGlassClass: string;
  bouncingId: string | null;
  onAppClick: (id: string) => void;
  onToggleMixer: () => void;
}) {
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const clientX = e.clientX;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      itemRefs.current.forEach((btn) => {
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const distance = Math.abs(clientX - center);
        if (distance < 95) {
          const factor = Math.cos((distance / 95) * (Math.PI / 2));
          const scale = 1 + 0.4 * factor;
          const lift = factor * 11;
          btn.style.transform = `translate3d(0, -${lift.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        } else {
          btn.style.transform = "translate3d(0, 0, 0) scale(1)";
        }
      });
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    itemRefs.current.forEach((btn) => {
      if (btn) btn.style.transform = "translate3d(0, 0, 0) scale(1)";
    });
  };

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3.5 z-30 flex justify-center px-3">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`pointer-events-auto flex items-end gap-2 rounded-2xl border px-3 py-2 transition-colors duration-200 ${dockGlassClass}`}
      >
        {DOCK_APPS.map((app, index) => {
          const isBouncing = bouncingId === app.id;
          return (
            <div key={app.id} className="group relative flex flex-col items-center">
              <span className="pointer-events-none absolute -top-9 hidden whitespace-nowrap rounded-lg border border-[#263957] bg-[#080F24]/95 px-2 py-0.5 text-[10px] font-medium text-[#F5F8FF] shadow-lg group-hover:block">
                {app.name}
              </span>
              <button
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                type="button"
                onClick={() => onAppClick(app.id)}
                style={{ willChange: "transform" }}
                className={`h-10 w-10 overflow-hidden rounded-xl shadow-md transition-transform duration-150 ease-out sm:h-11 sm:w-11 ${
                  isBouncing ? "-translate-y-3" : ""
                }`}
                aria-label={app.name}
              >
                <DockAppSvg id={app.id} />
              </button>
              <span
                className={`mt-1 h-1 w-1 rounded-full ${
                  app.active ? "bg-[#31C8FF]" : "bg-transparent"
                }`}
              />
            </div>
          );
        })}

        <div className="mx-1 h-8 w-px self-center bg-[#F5F8FF]/15" />
        <button
          type="button"
          onClick={onToggleMixer}
          className="hidden items-center gap-2 self-center rounded-xl border border-[#F5F8FF]/12 bg-white/10 px-2.5 py-1.5 text-[11px] text-[#F5F8FF] transition hover:bg-white/20 sm:flex"
        >
          <Wifi className="h-3.5 w-3.5 text-[#31C8FF]" />
          <Volume2 className="h-3.5 w-3.5 text-[#F5F8FF]" />
          <span className="font-mono font-medium tabular-nums">09:41</span>
        </button>
      </div>
    </div>
  );
}
