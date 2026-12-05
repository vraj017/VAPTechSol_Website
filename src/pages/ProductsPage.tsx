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
  Regex, KeyRound, Clock, Hash, Binary, ListFilter, Braces, Wand2, Gamepad2
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProductsPageProps {
  onNavigate: (page: PageRoute) => void;
}

type AlignSuiteFilter = 'all' | 'shell' | 'code' | 'sql' | 'beautifier' | 'markdown' | 'toolbox' | 'extras';

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  const [alignFilter, setAlignFilter] = useState<AlignSuiteFilter>('all');

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const devToolboxItems = [
    {
      name: 'Smart Detect',
      desc: 'Inspects your clipboard and automatically opens & populates the matching tool (JSON, JWT, Cron, Unix Timestamp, URL, or Base64).',
      badge: 'Auto-Route',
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
      name: 'UUID & IDs',
      desc: 'Generate bulk UUID v4, sortable ULIDs, or 128-bit Hex tokens with uppercase and hyphen toggles.',
      badge: 'Identity',
    },
    {
      name: 'Timestamp',
      desc: 'Convert Unix seconds, milliseconds, or ISO date strings into Unix sec/ms, ISO 8601, UTC, local time, and relative time.',
      badge: 'Time',
    },
    {
      name: 'Cron Parser',
      desc: 'Explain 5-field cron expressions in plain English, inspect each field, and preview the next 5 upcoming local run times.',
      badge: 'Schedule',
    },
    {
      name: 'Base64 & URL Encode',
      desc: 'Bidirectional UTF-8 safe Base64 and URI component encoding and decoding.',
      badge: 'Encode',
    },
    {
      name: 'Case Convert',
      desc: 'Convert identifiers between camelCase, kebab-case, snake_case, PascalCase, CONSTANT_CASE, Title Case, UPPER, and lower.',
      badge: 'Naming',
    },
    {
      name: 'Hash & SHA',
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
      id: 'shell' as const,
      badge: 'Privacy, Architecture & PWA',
      title: '100% Client-Side Offline PWA & Navigation',
      icon: Lock,
      accent: 'emerald',
      highlights: [
        { label: '100% Client-Side & Offline PWA', detail: 'All diffing, formatting, hashing, and compression run locally in your browser—no code ever hits a server. Install as a standalone desktop or mobile app via the Install button and work completely offline.' },
        { label: 'Premium White & Dark Mode', detail: 'Starts in Premium White by default and lets you switch cleanly to Dark Mode anytime from the sidebar or mobile header.' },
        { label: 'Command Palette (Ctrl+K / ⌘K)', detail: 'Jump directly to any workspace, Dev Toolbox sub-tool, or theme toggle from anywhere using your keyboard.' },
        { label: 'Responsive Mobile Workspace', detail: 'Automatically adapts to touch-friendly line-numbered editors and a hunk-based diff viewer on mobile phones.' },
        { label: 'Live Site Visitor Counter', detail: 'Tracks and displays total site visits directly in the bottom status bar and mobile drawer.' },
      ],
    },
    {
      id: 'code' as const,
      badge: '30+ Languages',
      title: 'Code Compare & Change Inspector',
      icon: GitCompare,
      accent: 'orange',
      highlights: [
        { label: 'Monaco Diff Editor (Split / Unified)', detail: 'Edit either side live with syntax highlighting, or toggle between side-by-side and inline unified diff views.' },
        { label: 'Drag-and-Drop & Upload', detail: 'Drop any file onto the Left (Original) or Right (Modified) half—or click Upload—to load it and auto-detect the language.' },
        { label: 'Noise-Free Diff Options', detail: 'Toggle Ignore Whitespace, Ignore Case, and Word Wrap to eliminate noisy formatting diffs.' },
        { label: 'Semantic JSON Key-Sort', detail: 'Click Sort JSON to recursively sort object keys alphabetically and format both sides before comparing API payloads.' },
        { label: 'Hunk Navigation & Line-by-Line Merge', detail: 'Step through changes with < / > (or F7 / Shift+F7), and click ← or → to merge the active change between Original and Modified.' },
        { label: 'Change Inspector', detail: 'Detailed breakdown showing similarity %, additions/deletions/modifications, a Semantic Summary, token-level word diffs, and hunk search/filtering with one-click Locate.' },
        { label: 'Secret Shield', detail: 'Automatically detects and masks pasted or uploaded API keys, tokens, and credentials—with an option to review or unmask inside the Shield modal.' },
        { label: 'Sharing & Multi-Format Exports', detail: 'Generate compressed URL hash Share links, Copy PR Notes (GitHub/GitLab Markdown changelog), download interactive HTML Diff Reports, or export standard unified .patch files.' },
      ],
    },
    {
      id: 'sql' as const,
      badge: '5 SQL Dialects',
      title: 'SQL Compare & Dialect Normalizer',
      icon: Database,
      accent: 'blue',
      highlights: [
        { label: '5 Dialect Support', detail: 'Switch seamlessly between Standard SQL, MySQL, PostgreSQL, Oracle PL/SQL, and Transact-SQL (T-SQL).' },
        { label: 'Pre-Compare Cleanup', detail: 'Toggle Strip Comments (-- and /* ... */) and Ignore Whitespace, or click Format to normalize both queries in place.' },
        { label: 'Format Rules Drawer', detail: 'Configure keyword, function, and data-type casing (UPPERCASE / lowercase / Preserve), boolean operator placement (AND/OR before or after line break), and expression wrap width.' },
        { label: 'Full Diff & Protection Suite', detail: 'Includes Split/Unified view, Change Inspector, Secret Shield for connection strings & passwords, Share links, Copy PR Notes, HTML SQL Report, and .patch export.' },
      ],
    },
    {
      id: 'beautifier' as const,
      badge: '35+ Languages Syntax',
      title: 'Multi-Language Beautifier',
      icon: Sparkles,
      accent: 'orange',
      highlights: [
        { label: 'Multi-Language Formatting', detail: 'Format JavaScript, TypeScript, JSON, HTML, CSS, and SQL—plus syntax-highlighted editing across 35+ languages.' },
        { label: 'Customizable Formatting Rules', detail: 'Configure indentation (2, 4, 8 spaces or Tabs), line wrap (80, 100, 120, or No Wrap), Auto-Format on change, and Redgate-style SQL Rules when SQL is selected.' },
        { label: 'Resizable Split Panes', detail: 'Drag the center divider to resize Raw Input vs. Beautified Output, load quick JS/SQL/HTML scramble samples, and Copy or Download the formatted file.' },
      ],
    },
    {
      id: 'markdown' as const,
      badge: 'GFM + Auto-Save',
      title: 'Markdown Studio',
      icon: FileText,
      accent: 'blue',
      highlights: [
        { label: 'Dual-Pane Editor', detail: 'Switch between Split, Editor, and Preview modes with full GitHub Flavored Markdown (tables, task checkboxes, blockquotes, fenced code blocks).' },
        { label: 'Live Metrics & Auto-Save', detail: 'Tracks words, lines, and estimated reading time in real time while automatically persisting your draft in localStorage.' },
        { label: 'Instant Exports', detail: 'Copy Markdown, Copy HTML, or download .md and styled .html documents in a single click.' },
      ],
    },
    {
      id: 'extras' as const,
      badge: 'Break & Feedback',
      title: 'Destress Zone & Feature Request',
      icon: Coffee,
      accent: 'orange',
      highlights: [
        { label: 'Destress Zone Mini-Games', detail: 'Take a quick break with an Excuse Generator (Panic! button), Legacy Bug Battler mini-RPG, Productivity LOC Clicker, Bubble Wrap (with Web Audio pop sound), Code Incinerator, and Virtual Coffee Lounge.' },
        { label: 'Direct Feature Request', detail: 'Submit feature ideas, enhancements, or bug reports directly to info@vaptechsol.com via your mail client, Gmail web, or Copy Draft—with optional browser & version diagnostics attached.' },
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
                <span>Featured Flagship Product • Offline Developer Suite</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111c2d] tracking-tight">
                Align: All-in-One Code Compare, Beautifier & Dev Toolbox
              </h2>

              <p className="text-base text-[#424653] leading-relaxed">
                A 100% client-side, installable offline PWA developer suite uniting Monaco code diffing across 30+ languages, dialect-aware SQL comparison, multi-language beautification, a GFM Markdown Studio, Secret Shield masking, and a 13-tool Dev Toolbox—with zero server transmissions.
              </p>

              {/* 4 Headline Feature Points (2x2 grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="bg-[#fff9f5] p-4 rounded-2xl border border-orange-100 space-y-1.5 hover:border-[#ff6b00] transition-colors">
                  <div className="flex items-center gap-2.5 font-bold text-sm text-[#111c2d]">
                    <GitCompare className="w-5 h-5 text-[#ff6b00]" />
                    <span>Code & SQL Compare</span>
                  </div>
                  <p className="text-xs text-[#424653] leading-relaxed">
                    Split/Unified Monaco diffing, 5 SQL dialects, JSON Key-Sort, line merge, Change Inspector, and .patch / HTML exports.
                  </p>
                </div>

                <div className="bg-[#fff9f5] p-4 rounded-2xl border border-orange-100 space-y-1.5 hover:border-[#ff6b00] transition-colors">
                  <div className="flex items-center gap-2.5 font-bold text-sm text-[#111c2d]">
                    <ShieldAlert className="w-5 h-5 text-emerald-600" />
                    <span>Secret Shield & Privacy</span>
                  </div>
                  <p className="text-xs text-[#424653] leading-relaxed">
                    Auto-masks pasted or uploaded API keys, tokens, and connection strings. 100% local execution, installable offline PWA.
                  </p>
                </div>

                <div className="bg-[#fff9f5] p-4 rounded-2xl border border-orange-100 space-y-1.5 hover:border-[#ff6b00] transition-colors">
                  <div className="flex items-center gap-2.5 font-bold text-sm text-[#111c2d]">
                    <Sparkles className="w-5 h-5 text-[#ff6b00]" />
                    <span>Beautifier & Markdown</span>
                  </div>
                  <p className="text-xs text-[#424653] leading-relaxed">
                    Format JS, TS, JSON, HTML, CSS & SQL (35+ syntax languages) alongside a dual-pane GFM Markdown Studio with live metrics.
                  </p>
                </div>

                <div className="bg-[#fff9f5] p-4 rounded-2xl border border-orange-100 space-y-1.5 hover:border-[#ff6b00] transition-colors">
                  <div className="flex items-center gap-2.5 font-bold text-sm text-[#111c2d]">
                    <Wrench className="w-5 h-5 text-[#1053D4]" />
                    <span>13-Tool Dev Toolbox + Ctrl+K</span>
                  </div>
                  <p className="text-xs text-[#424653] leading-relaxed">
                    Smart clipboard auto-detection, Regex Lab, JWT Inspector, Gzip, Cron, Hash & SHA, UUID/ULID, plus Command Palette navigation.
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
                  { id: 'all', label: 'All Suites' },
                  { id: 'shell', label: 'Privacy & PWA' },
                  { id: 'code', label: 'Code Compare' },
                  { id: 'sql', label: 'SQL Compare' },
                  { id: 'beautifier', label: 'Beautifier' },
                  { id: 'markdown', label: 'Markdown Studio' },
                  { id: 'toolbox', label: 'Dev Toolbox (13)' },
                  { id: 'extras', label: 'Destress & Feedback' },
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

            {/* Dev Toolbox 13-Utility Showcase */}
            {showToolbox && (
              <div className="rounded-2xl border border-[#d0daf2] bg-gradient-to-br from-[#f6f9ff] via-white to-[#fff9f5] p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#1053D4] text-white flex items-center justify-center shadow-xs">
                      <Wrench className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-extrabold text-[#111c2d]">
                        Dev Toolbox: 13 Instant Offline Developer Utilities
                      </h4>
                      <p className="text-xs text-[#424653]">
                        Zero network requests—powered locally by Web Crypto API, browser-native Compression Streams, and Smart Detect clipboard routing.
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-[#1053D4]/10 text-[#1053D4] border border-[#1053D4]/20">
                    13 OFFLINE UTILITIES
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {devToolboxItems.map((tool) => (
                    <div
                      key={tool.name}
                      className="bg-white rounded-xl p-4 border border-[#e2e8f5] hover:border-[#1053D4] transition-colors space-y-1.5 shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-[#111c2d]">{tool.name}</span>
                        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#f0f4ff] text-[#1053D4]">
                          {tool.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#424653] leading-relaxed">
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
