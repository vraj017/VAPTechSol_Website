import React, { useState } from 'react';
import { PageRoute } from '../types.ts';
import { RideSyncPhonePreview, AlignEditorPreview } from '../components/Illustrations.tsx';
import { 
  AnimatedRadarIcon, 
  AnimatedRadioIcon, 
  AnimatedMobileIcon, 
  AnimatedShieldIcon,
  AnimatedLiveHeartbeat,
  AnimatedCompassIcon,
  AnimatedLockNdaIcon,
  AnimatedRocketIcon,
  AnimatedTerminalIcon,
  ScrollReveal
} from '../components/AnimatedIcons.tsx';
import { 
  WifiOff, ArrowRight, Mail, ExternalLink, Database, Sparkles, GitCompare, Lock, CheckCircle2,
  ShieldAlert, Command, Smartphone, FileText, Wrench, Coffee, Download, Share2, SlidersHorizontal,
  Regex, KeyRound, Clock, Hash, Binary, ListFilter, Braces, Wand2, Gamepad2,
  Palette, Image, Workflow, Code, Layers
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProductsPageProps {
  onNavigate: (page: PageRoute) => void;
}

type AlignSuiteFilter = 'all' | 'design' | 'creative' | 'diff' | 'beautifier' | 'toolbox' | 'craft';

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  const [alignFilter, setAlignFilter] = useState<AlignSuiteFilter>('all');

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const devToolboxItems = [
    {
      name: '.env & Config Compare',
      desc: 'Diff .env.local vs. .env.production in a structured table showing Changed, Added, and Missing keys, with Secret Shield masking enabled by default.',
      badge: 'New • Config',
    },
    {
      name: 'cURL Converter & HTTP Ref',
      desc: 'Paste any curl command (-X, -H, -d) and convert it to JS Fetch, Axios, or Python requests, plus a quick HTTP status code reference drawer.',
      badge: 'New • API',
    },
    {
      name: 'JSON → TS / Zod & Mock Data',
      desc: 'Infer strict TypeScript interfaces and zod schemas from any JSON sample, or generate 5–50 realistic mock user records as JSON or CSV.',
      badge: 'New • Schema',
    },
    {
      name: 'UUID / ULID & Token Generator',
      desc: 'Generate UUID v4, sortable ULIDs, or 32-char hex tokens with uppercase and hyphen toggles.',
      badge: 'Identity',
    },
    {
      name: 'Unix Timestamp Converter',
      desc: 'Bidirectional Unix seconds/ms ↔ ISO 8601, UTC, local time, and relative time.',
      badge: 'Time',
    },
    {
      name: 'Cron Expression Parser',
      desc: 'Explains 5-field cron schedules in plain English, inspects each field, and calculates upcoming execution timestamps.',
      badge: 'Schedule',
    },
    {
      name: 'JSON Studio',
      desc: 'Validate, pretty-print, or minify JSON payloads instantaneously.',
      badge: 'Format',
    },
    {
      name: 'Regex Lab',
      desc: 'Live testing with g/i/m/s flags, match highlighting, capture group breakdown, presets (Email, URL, IPv4, UUID, ISO Date, Hex), and cheatsheet.',
      badge: 'Pattern',
    },
    {
      name: 'Text & Lists',
      desc: 'Sort lines (A–Z, Z–A, Shortest, Longest, Natural), deduplicate, remove blanks, trim, add line numbers, wrap quotes, and inject prefix/suffix with live counts.',
      badge: 'Transform',
    },
    {
      name: 'Gzip Encrypt / Decrypt',
      desc: 'Browser-native gzip or deflate into Base64 or Hex, compression ratio stats, .gz upload, and .gz binary download.',
      badge: 'Compress',
    },
    {
      name: 'Base64 Encoder / Decoder',
      desc: 'Bidirectional UTF-8 safe Base64 encoding and decoding entirely inside your browser.',
      badge: 'Encode',
    },
    {
      name: 'URL Encode / Decode',
      desc: 'Bidirectional URI component encoding and decoding for clean query strings and API payloads.',
      badge: 'URI',
    },
    {
      name: 'Case Convert',
      desc: 'Convert identifiers between camelCase, kebab-case, snake_case, PascalCase, CONSTANT_CASE, Title Case, UPPER, and lower.',
      badge: 'Naming',
    },
    {
      name: 'SHA Hash Generator',
      desc: 'Generate SHA-256, SHA-512, and SHA-1 cryptographic digests locally via the Web Crypto API.',
      badge: 'Crypto',
    },
    {
      name: 'JWT Inspector',
      desc: 'Decode JWT headers and payload claims locally without ever sending tokens online.',
      badge: 'Security',
    },
    {
      name: 'Scratchpad',
      desc: 'Auto-saved local notes buffer with instant .md export.',
      badge: 'Notes',
    },
  ];

  const alignSuites = [
    {
      id: 'design' as const,
      badge: '5 Design Studio Tools',
      title: 'Design Studio for UI/UX & Frontend',
      icon: Palette,
      accent: 'orange',
      highlights: [
        { label: 'Colors & WCAG Contrast', detail: 'Generates an 11-step (50–950) Tailwind shade ramp from any Hex color, checks real-time WCAG 2.1 AA/AAA contrast ratios, and exports CSS :root, Tailwind @theme, or JSON design tokens.' },
        { label: 'Shadows & Glassmorphism Lab', detail: 'Interactive sliders for multi-layer box-shadow elevation, corner radius, backdrop-blur, and surface opacity over Light, Mesh, and Dark backgrounds, with one-click CSS copy.' },
        { label: 'CSS Gradient Studio', detail: 'Multi-stop Linear, Radial, and Conic gradient builder with angle control, curated presets, and CSS + Tailwind arbitrary class export.' },
        { label: 'SVG Optimizer & React JSX', detail: 'Paste or upload .svg files for live Light/Dark/Checkerboard preview, metadata cleanup with byte-savings %, and instant React JSX (className, camelCase attributes) + CSS Data URI conversion.' },
        { label: 'Layout & Fluid Typography', detail: 'Visual Flexbox & CSS Grid playground (columns, alignment, gap) plus a responsive clamp() typography calculator and px ↔ rem reference table.' },
      ],
    },
    {
      id: 'creative' as const,
      badge: 'Visual & Live Preview Studios',
      title: 'Visual Diff, HTML/CSS Preview & Mermaid',
      icon: Image,
      accent: 'blue',
      highlights: [
        { label: 'HTML / CSS Live Preview', detail: 'Dual HTML Markup and CSS Stylesheet Monaco editors paired with a sandboxed Live Browser Preview iframe.' },
        { label: 'Responsive Viewports & Presets', detail: 'Desktop / Tablet (768px) / Mobile (375px) viewport toggles, Light/Subtle/Dark canvas backdrops, built-in UI presets (Feature Card, Pricing Grid, Bento Layout), js-beautify formatting, and full .html download/copy.' },
        { label: 'Visual / Image Screenshot Diff', detail: 'Drag & drop UI design mockups vs. live build screenshots (PNG, JPG, WebP, SVG) with zero server uploads.' },
        { label: '4 Local HTML5 Canvas Diff Modes', detail: 'Compare images via Split Slider, Side-by-Side, Onion Skin Blend, and Pixel Diff Highlight—calculating % pixel match and highlighting deltas in orange.' },
        { label: 'Mermaid Diagram Studio', detail: 'Lazy-loaded code-to-diagram workspace supporting Flowcharts, Sequence Diagrams, ER Schemas, and State Machines, synced with Light/Dark theme and 1-click .svg export.' },
      ],
    },
    {
      id: 'diff' as const,
      badge: 'Code & SQL Diff Suites',
      title: 'Code Compare (30+ Langs) & SQL Compare',
      icon: GitCompare,
      accent: 'orange',
      highlights: [
        { label: 'Monaco Code Diff + Drag & Drop', detail: 'Split or Unified views across 30+ languages. Drop files directly onto Original or Modified panels, toggle Ignore Whitespace/Case/Word Wrap, or run Sort JSON Keys semantic normalization.' },
        { label: '1-Click Hunk Merge & Inspector', detail: 'Step through hunks (< / >, F7 / Shift+F7), merge changes line-by-line (← / →) from the compact navigator, and inspect similarity %, semantic summaries, token diffs, and hunk search.' },
        { label: 'Secret Shield & Exports', detail: 'Auto-masks pasted/uploaded API keys and credentials with review/unmask controls. Share compressed URL hash links, Copy PR Notes, download HTML Diff Reports, or export .patch files.' },
        { label: 'SQL Compare (5 Dialects)', detail: 'Compare Standard SQL, MySQL, PostgreSQL, Oracle PL/SQL, and T-SQL. Strip comments (-- and /* ... */), ignore whitespace, format in place, and configure keyword/function/data-type casing and AND/OR breaks in the Format Rules Drawer.' },
      ],
    },
    {
      id: 'beautifier' as const,
      badge: 'Formatting & Docs',
      title: 'Multi-Language Beautifier & Markdown Studio',
      icon: Sparkles,
      accent: 'blue',
      highlights: [
        { label: 'Multi-Language Beautifier', detail: 'Format JS, TS, JSON, HTML, CSS, and SQL—plus syntax-highlighted editing across 35+ languages.' },
        { label: 'Customizable Rules & Split Panes', detail: 'Set indentation (2, 4, 8 spaces or Tabs), line wrap (80, 100, 120, No Wrap), Auto-Format, Redgate-style SQL Rules, resizable split panes, scramble samples, and Copy/Download.' },
        { label: 'Markdown Studio (GFM)', detail: 'Dual-pane Split, Editor, and Preview modes supporting tables, task checkboxes, blockquotes, and fenced code blocks.' },
        { label: 'Live Metrics & Auto-Save', detail: 'Tracks words, lines, and reading time in real time, persists drafts locally in localStorage, and exports Copy MD, Copy HTML, .md, and styled .html documents.' },
      ],
    },
    {
      id: 'craft' as const,
      badge: 'UI/UX Craft, PWA & Extras',
      title: 'Offline PWA, Visual Craft & Destress Zone',
      icon: Lock,
      accent: 'emerald',
      highlights: [
        { label: '100% Client-Side Offline PWA', detail: 'All diffing, image canvas comparison, formatting, hashing, and compression run locally with zero server uploads. Installable on desktop and mobile for offline use.' },
        { label: 'Premium White UI + Dark Mode', detail: 'High-contrast crisp light default theme with unified single-row toolbars, sleek editor headers, and instant Dark Mode switching.' },
        { label: 'Phosphor Duotone + Motion Craft', detail: 'Duotone active/accent icons wrapped in spring micro-animations across copy checks, theme toggles, shields, downloads, swaps, and search.' },
        { label: 'Collapsible Grids & Ctrl+K Palette', detail: 'Dedicated collapsible Design Studio (5) and Dev Utilities (16) 2-column sidebar grids on desktop & mobile drawer, plus Command Palette (Ctrl+K / ⌘K) to jump to any tool, inspector, or theme.' },
        { label: 'Responsive Mobile & Live Status Footer', detail: 'Touch-friendly line-numbered mobile editors, hunk diff viewer, live site visit telemetry, version badge (v1.1.47), quick feedback trigger, and Made with ❤️ by VAPTechSol.' },
        { label: 'Destress Zone & Feature Request', detail: 'Take a break with Excuse Generator (Panic!), Legacy Bug Battler RPG, LOC Clicker, Web Audio Bubble Wrap, Code Incinerator, Virtual Coffee Lounge, or send Feature Requests to info@vaptechsol.com.' },
      ],
    },
  ];

  const showToolbox = alignFilter === 'all' || alignFilter === 'toolbox';
  const visibleSuites = alignFilter === 'all'
    ? alignSuites
    : alignSuites.filter((s) => s.id === alignFilter);

  return (
    <div className="space-y-24 md:space-y-32">
      {/* 1. HERO HEADER */}
      <section className="pt-6 md:pt-12 pb-4">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2">
            <AnimatedLiveHeartbeat label="VAPTECHSOL PRODUCT LABS" />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#111c2d] tracking-tight leading-tight max-w-4xl mx-auto">
            Digital Products Built for the <span className="text-[#1053D4]">Real World.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#424653] max-w-3xl mx-auto leading-relaxed">
            In addition to client engineering services, VapTechSol designs, engineers, and operates proprietary digital applications and developer tools built on resilient distributed foundations and client-side performance.
          </p>

          {/* Quick Product Quicklinks */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <button
              onClick={() => scrollToSection('ridesync')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#d0daf2] hover:border-[#1053D4] text-[#111c2d] hover:text-[#1053D4] text-xs font-bold transition-all shadow-2xs cursor-pointer"
            >
              <AnimatedRadarIcon size={16} />
              <span>RideSync • Mobility Companion</span>
            </button>
            <button
              onClick={() => scrollToSection('align')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#d0daf2] hover:border-[#ff6b00] text-[#111c2d] hover:text-[#ff6b00] text-xs font-bold transition-all shadow-2xs cursor-pointer"
            >
              <GitCompare className="w-4 h-4 text-[#ff6b00]" />
              <span>Align • Code Differ & Dev Suite</span>
              <span className="text-[10px] font-mono bg-orange-100 text-orange-700 px-1.5 py-0.2 rounded font-semibold">Live PWA</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. FEATURED FLAGSHIP PRODUCT: RIDESYNC */}
      <section id="ridesync" className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <ScrollReveal>
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#d0daf2] shadow-md grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1053D4] bg-[#e8eeff] px-3.5 py-1.5 rounded-full border border-blue-200">
                <AnimatedRadarIcon size={16} />
                <span>Featured Flagship Product • Mobility & Connected Travel</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111c2d] tracking-tight">
                RideSync: Connected Group Riding Companion
              </h2>

              <p className="text-base text-[#424653] leading-relaxed">
                A connected riding companion designed to bring live location sharing, ride coordination, and voice communication together in one connected experience. Engineered for group road trips, motorcycle rides, and cycling convoys.
              </p>

              {/* 4 Feature Points (2x2 grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="bg-[#f0f3ff] p-4 rounded-2xl border border-[#d0daf2] space-y-2 hover:border-[#1053D4] transition-colors">
                  <div className="flex items-center gap-2.5 font-bold text-sm text-[#111c2d]">
                    <AnimatedRadarIcon size={20} />
                    <span>Live Group Location</span>
                  </div>
                  <p className="text-xs text-[#424653] leading-relaxed">
                    Real-time map tracking to see where every rider or traveler is in the convoy.
                  </p>
                </div>

                <div className="bg-[#f0f3ff] p-4 rounded-2xl border border-[#d0daf2] space-y-2 hover:border-[#1053D4] transition-colors">
                  <div className="flex items-center gap-2.5 font-bold text-sm text-[#111c2d]">
                    <AnimatedRadioIcon size={20} />
                    <span>Push-to-Talk Voice</span>
                  </div>
                  <p className="text-xs text-[#424653] leading-relaxed">
                    Instant, crystal-clear voice communication keeping the group connected on the go.
                  </p>
                </div>

                <div className="bg-[#f0f3ff] p-4 rounded-2xl border border-[#d0daf2] space-y-2 hover:border-[#1053D4] transition-colors">
                  <div className="flex items-center gap-2.5 font-bold text-sm text-[#111c2d]">
                    <AnimatedCompassIcon size={20} />
                    <span>Offline Route Navigation</span>
                  </div>
                  <p className="text-xs text-[#424653] leading-relaxed">
                    Reliable route navigation and caching even when mobile signal drops in remote areas.
                  </p>
                </div>

                <div className="bg-[#f0f3ff] p-4 rounded-2xl border border-[#d0daf2] space-y-2 hover:border-[#1053D4] transition-colors">
                  <div className="flex items-center gap-2.5 font-bold text-sm text-[#111c2d]">
                    <AnimatedShieldIcon size={20} />
                    <span>Smart Convoy Alerts</span>
                  </div>
                  <p className="text-xs text-[#424653] leading-relaxed">
                    Automated notifications if a rider falls behind or takes an unexpected turn.
                  </p>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href="https://ridesync.vaptechsol.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1053D4] hover:bg-[#0c44b0] text-white text-sm font-semibold shadow-md transition-all active:scale-[0.99] group"
                >
                  <AnimatedRadarIcon size={18} />
                  <span>Request Early Access</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href="mailto:info@vaptechsol.com"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-[#d0daf2] hover:border-[#1053D4] text-[#111c2d] hover:text-[#1053D4] text-sm font-semibold transition-all shadow-xs group"
                >
                  <Mail className="w-4 h-4 text-[#1053D4] transition-transform group-hover:scale-110" />
                  <span>info@vaptechsol.com</span>
                </a>
              </div>
            </div>

            {/* Right Mobile App Preview */}
            <div className="lg:col-span-5 flex justify-center">
              <RideSyncPhonePreview />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. FEATURED FLAGSHIP PRODUCT: ALIGN */}
      <section id="align" className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24 space-y-10">
        <ScrollReveal>
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#d0daf2] shadow-md grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Details */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ff6b00] bg-orange-50 px-3.5 py-1.5 rounded-full border border-orange-200">
                <AnimatedTerminalIcon size={16} />
                <span>Featured Flagship Product • Offline Developer & Design Suite</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111c2d] tracking-tight">
                Align: 8+ Workspaces, 5 Design Tools & 16 Dev Utilities
              </h2>

              <p className="text-base text-[#424653] leading-relaxed">
                A 100% client-side, offline-ready PWA crafted with Premium White & Dark themes, Phosphor Duotone motion icons, and built-in Secret Shield—uniting Code Compare, Visual Screenshot Diff, SQL Compare, Beautifier, Markdown Studio, HTML/CSS Live Preview, Mermaid Diagrams, Design Studio, and 16 Dev Utilities with zero server uploads.
              </p>

              {/* Headline Stats Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="bg-[#f8faff] border border-[#d0daf2] rounded-xl p-3 text-center">
                  <div className="text-xl font-extrabold text-[#1053D4]">8+</div>
                  <div className="text-[11px] font-semibold text-[#424653]">Workspaces & Studios</div>
                </div>
                <div className="bg-[#fff9f5] border border-orange-200 rounded-xl p-3 text-center">
                  <div className="text-xl font-extrabold text-[#ff6b00]">5</div>
                  <div className="text-[11px] font-semibold text-[#424653]">Design Studio Tools</div>
                </div>
                <div className="bg-[#f8faff] border border-[#d0daf2] rounded-xl p-3 text-center">
                  <div className="text-xl font-extrabold text-[#1053D4]">16</div>
                  <div className="text-[11px] font-semibold text-[#424653]">Quick Dev Utilities</div>
                </div>
                <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 text-center">
                  <div className="text-xl font-extrabold text-emerald-700">100%</div>
                  <div className="text-[11px] font-semibold text-emerald-800">Client-Side PWA</div>
                </div>
              </div>

              {/* 4 Headline Feature Points (2x2 grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="bg-[#fff9f5] p-4 rounded-2xl border border-orange-100 space-y-1.5 hover:border-[#ff6b00] transition-colors">
                  <div className="flex items-center gap-2.5 font-bold text-sm text-[#111c2d]">
                    <GitCompare className="w-5 h-5 text-[#ff6b00]" />
                    <span>Code, Visual & SQL Diff</span>
                  </div>
                  <p className="text-xs text-[#424653] leading-relaxed">
                    Drag & drop 30+ languages, HTML5 Canvas Screenshot Pixel Diff, 5 SQL dialects, 1-click hunk merge, and Secret Shield.
                  </p>
                </div>

                <div className="bg-[#fff9f5] p-4 rounded-2xl border border-orange-100 space-y-1.5 hover:border-[#ff6b00] transition-colors">
                  <div className="flex items-center gap-2.5 font-bold text-sm text-[#111c2d]">
                    <Palette className="w-5 h-5 text-[#ff6b00]" />
                    <span>5-Tool Design Studio</span>
                  </div>
                  <p className="text-xs text-[#424653] leading-relaxed">
                    11-step Tailwind Colors & WCAG, Glassmorphism Lab, Gradients, SVG → React JSX, and Flexbox/Grid + clamp() calculator.
                  </p>
                </div>

                <div className="bg-[#fff9f5] p-4 rounded-2xl border border-orange-100 space-y-1.5 hover:border-[#ff6b00] transition-colors">
                  <div className="flex items-center gap-2.5 font-bold text-sm text-[#111c2d]">
                    <Code className="w-5 h-5 text-[#1053D4]" />
                    <span>HTML/CSS, Mermaid & Docs</span>
                  </div>
                  <p className="text-xs text-[#424653] leading-relaxed">
                    Sandboxed responsive HTML/CSS preview, Flowchart/Sequence/ER Mermaid studio, Beautifier, and GFM Markdown Studio.
                  </p>
                </div>

                <div className="bg-[#fff9f5] p-4 rounded-2xl border border-orange-100 space-y-1.5 hover:border-[#ff6b00] transition-colors">
                  <div className="flex items-center gap-2.5 font-bold text-sm text-[#111c2d]">
                    <Wrench className="w-5 h-5 text-[#1053D4]" />
                    <span>16 Dev Utilities + Smart Paste</span>
                  </div>
                  <p className="text-xs text-[#424653] leading-relaxed">
                    .env Compare, cURL → Fetch/Axios/Python, JSON → TS/Zod & Mock Data, Regex Lab, JWT, Gzip, Ctrl+K, and 2-col sidebar grids.
                  </p>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href="https://align.vaptechsol.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#ff6b00] hover:bg-[#e05e00] text-white text-sm font-semibold shadow-md transition-all active:scale-[0.99] group"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Launch Align Live (Free PWA)</span>
                  <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href="mailto:info@vaptechsol.com"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white border border-[#d0daf2] hover:border-[#ff6b00] text-[#111c2d] hover:text-[#ff6b00] text-sm font-semibold transition-all shadow-xs group"
                >
                  <Mail className="w-4 h-4 text-[#ff6b00] transition-transform group-hover:scale-110" />
                  <span>info@vaptechsol.com</span>
                </a>
              </div>
            </div>

            {/* Right Interactive App Studio Preview */}
            <div className="lg:col-span-6 flex justify-center">
              <AlignEditorPreview />
            </div>
          </div>
        </ScrollReveal>

        {/* COMPLETE ALIGN CAPABILITIES EXPLORER */}
        <ScrollReveal>
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#d0daf2] shadow-sm space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#edf2fb] pb-6">
              <div className="space-y-2 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
                  Complete Align Capability Breakdown
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111c2d] tracking-tight">
                  Every Tool Inside Align, Engineered for Speed & Privacy
                </h3>
                <p className="text-sm text-[#424653]">
                  Explore every workspace, keyboard shortcut, export format, and offline utility bundled in the Align suite.
                </p>
              </div>

              {/* Suite Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'All Workspaces' },
                  { id: 'design', label: 'Design Studio (5)' },
                  { id: 'creative', label: 'Visual, HTML & Mermaid' },
                  { id: 'diff', label: 'Code & SQL Diff' },
                  { id: 'beautifier', label: 'Beautifier & Markdown' },
                  { id: 'toolbox', label: '16 Dev Utilities' },
                  { id: 'craft', label: 'UI Craft, PWA & Extras' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setAlignFilter(tab.id as AlignSuiteFilter)}
                    className={`cursor-pointer px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                      alignFilter === tab.id
                        ? 'bg-[#111c2d] text-white shadow-xs'
                        : 'bg-[#f4f7fd] text-[#424653] hover:bg-[#e8eeff] hover:text-[#1053D4]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Suite Cards */}
            {visibleSuites.length > 0 && (
              <div className={`grid grid-cols-1 ${visibleSuites.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-2'} gap-6`}>
                {visibleSuites.map((suite) => {
                  const SuiteIcon = suite.icon;
                  const isOrange = suite.accent === 'orange';
                  const isEmerald = suite.accent === 'emerald';
                  const badgeClasses = isOrange
                    ? 'bg-orange-50 text-[#ff6b00] border-orange-200'
                    : isEmerald
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-[#e8eeff] text-[#1053D4] border-blue-200';
                  const iconBoxClasses = isOrange
                    ? 'bg-orange-50 text-[#ff6b00]'
                    : isEmerald
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-[#e8eeff] text-[#1053D4]';

                  return (
                    <div
                      key={suite.id}
                      className="rounded-2xl border border-[#e5eaf2] bg-[#fafcff] p-6 space-y-5 hover:border-[#c3c6d6] transition-all"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBoxClasses}`}>
                            <SuiteIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-lg font-extrabold text-[#111c2d] leading-snug">
                              {suite.title}
                            </h4>
                          </div>
                        </div>
                        <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${badgeClasses}`}>
                          {suite.badge}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {suite.highlights.map((item) => (
                          <div
                            key={item.label}
                            className="bg-white rounded-xl p-3.5 border border-[#e8edf7] space-y-1"
                          >
                            <div className="flex items-start gap-2 font-bold text-xs text-[#111c2d]">
                              <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                isOrange ? 'text-[#ff6b00]' : isEmerald ? 'text-emerald-600' : 'text-[#1053D4]'
                              }`} />
                              <span>{item.label}</span>
                            </div>
                            <p className="text-[11.5px] text-[#424653] leading-relaxed pl-5">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Dev Toolbox 16-Utility + Smart Paste Showcase */}
            {showToolbox && (
              <div className="rounded-2xl border border-[#d0daf2] bg-gradient-to-br from-[#f6f9ff] via-white to-[#fff9f5] p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#1053D4] text-white flex items-center justify-center shadow-xs">
                      <Wrench className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-extrabold text-[#111c2d]">
                        Dev Toolbox: 16 Instant Offline Utilities + Smart Clipboard Auto-Detect
                      </h4>
                      <p className="text-xs text-[#424653]">
                        Collapsible 2-column sidebar grid with one-click Smart Clipboard Auto-Detect (JWT, JSON, Cron, Timestamps, curl, .env, URL, Base64) and zero network requests.
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-[#1053D4]/10 text-[#1053D4] border border-[#1053D4]/20">
                    16 UTILITIES + SMART DETECT
                  </span>
                </div>

                {/* Smart Clipboard Auto-Detect Highlight Banner */}
                <div className="bg-white rounded-xl p-4 border border-orange-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#ff6b00] flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-[#111c2d]">Smart Clipboard Auto-Detect</div>
                      <p className="text-xs text-[#424653]">
                        One-click clipboard analysis automatically detects JWTs, JSON, Cron expressions, Timestamps, curl commands, .env blocks, URLs, or Base64 and opens the right utility pre-populated.
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-orange-50 text-[#ff6b00] border border-orange-200 shrink-0 self-start sm:self-center">
                    AUTO-ROUTE
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {devToolboxItems.map((tool) => (
                    <div
                      key={tool.name}
                      className="bg-white rounded-xl p-4 border border-[#e2e8f5] hover:border-[#1053D4] transition-colors space-y-1.5 shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-xs sm:text-sm text-[#111c2d]">{tool.name}</span>
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#f0f4ff] text-[#1053D4] shrink-0">
                          {tool.badge}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-[#424653] leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>
      </section>

      {/* 4. PRODUCT ENGINEERING PRINCIPLES */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1053D4]">
              VapTechSol Product Labs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111c2d] tracking-tight">
              Product Engineering Principles
            </h2>
            <p className="text-base text-[#424653] leading-relaxed">
              Every application engineered inside our labs adheres to three foundational tenets, guaranteeing long-term utility, dependable behavior, and seamless UX.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ScrollReveal delay={0.1}>
            <div className="bg-white p-8 rounded-3xl border border-[#e5eaf2] shadow-sm hover:border-[#1053D4] hover:shadow-xl transition-all space-y-4 h-full flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#e8eeff] flex items-center justify-center text-[#1053D4] transition-transform group-hover:scale-110">
                  <WifiOff className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#111c2d] group-hover:text-[#1053D4] transition-colors">Offline-First Reliability</h3>
                <p className="text-sm text-[#424653] leading-relaxed">
                  Mobile software shouldn't die when network connectivity drops. Our products feature local SQLite caching, conflict-free replicated data types, and transparent background synchronization.
                </p>
              </div>
              <div className="pt-2 text-xs font-mono font-semibold text-[#1053D4]">
                ✓ ZERO BLANK SCREENS ON SIGNAL LOSS
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="bg-white p-8 rounded-3xl border border-[#e5eaf2] shadow-sm hover:border-[#1053D4] hover:shadow-xl transition-all space-y-4 h-full flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#e8eeff] flex items-center justify-center text-[#1053D4] transition-transform group-hover:scale-110">
                  <AnimatedRadarIcon size={26} />
                </div>
                <h3 className="text-xl font-bold text-[#111c2d] group-hover:text-[#1053D4] transition-colors">Micro-Precision Telemetry</h3>
                <p className="text-sm text-[#424653] leading-relaxed">
                  Real-time spatial data demands lightweight packet encoding and adaptive battery management. We optimize GPS sampling rates dynamically according to travel velocity and convoy proximity.
                </p>
              </div>
              <div className="pt-2 text-xs font-mono font-semibold text-[#1053D4]">
                ✓ SUB-15MS GEO-HASH PROCESSING
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="bg-white p-8 rounded-3xl border border-[#e5eaf2] shadow-sm hover:border-[#1053D4] hover:shadow-xl transition-all space-y-4 h-full flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#e8eeff] flex items-center justify-center text-[#1053D4] transition-transform group-hover:scale-110">
                  <AnimatedLockNdaIcon size={26} />
                </div>
                <h3 className="text-xl font-bold text-[#111c2d] group-hover:text-[#1053D4] transition-colors">Privacy by Architecture</h3>
                <p className="text-sm text-[#424653] leading-relaxed">
                  Location history and voice packets belong strictly to the user. We implement end-to-end encrypted session keys and ephemeral data pipelines that purge telemetry immediately after trips conclude.
                </p>
              </div>
              <div className="pt-2 text-xs font-mono font-semibold text-[#1053D4]">
                ✓ NO THIRD-PARTY TRACKING MATRICES
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. LABS PIPELINE */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="bg-[#f0f3ff] rounded-3xl p-8 sm:p-12 border border-[#d0daf2] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1053D4]">
                Upcoming Incubations
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111c2d]">
                Have a Proprietary Idea for Our Product Labs?
              </h3>
              <p className="text-sm sm:text-base text-[#424653] leading-relaxed">
                We frequently co-venture and joint-build specialized SaaS applications and mobility tooling with visionary industry leaders. If you bring domain expertise, we bring elite software architecture.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                onClick={() => onNavigate('contact')}
                className="cursor-pointer inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1053D4] hover:bg-[#0c44b0] text-white text-sm font-semibold shadow-md transition-all"
              >
                <AnimatedRocketIcon size={18} />
                <span>Propose a Co-Venture →</span>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
