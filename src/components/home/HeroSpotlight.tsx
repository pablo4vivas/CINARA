"use client";

import Link from "next/link";
import { useState } from "react";
import { GenerativeCover } from "@/components/ui/GenerativeCover";
import { TITLE_KIND_LABELS } from "@/lib/labels";
import type { TitleItem } from "@/types/cinara";

interface HeroSpotlightProps {
  titles: TitleItem[];
}

export function HeroSpotlight({ titles }: HeroSpotlightProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = titles[activeIndex] ?? titles[0];

  if (!current) return null;

  return (
    <section className="relative overflow-hidden rounded-[var(--cinara-radius-lg)] border border-white/12 bg-[#0d0d12] shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
      {/* Atmósfera de luz dinámica tipo proyector / órbita */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px] transition-all duration-700"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-sky-500/15 blur-[120px]"
      />
      {/* Cuadrícula técnica sutil estilo telemetría NASA */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-center lg:p-12">
        {/* Columna izquierda: Narrativa y controles */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-500/25 bg-blue-600/10 px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] text-slate-200 uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-600 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
            </span>
            Selección en órbita · {TITLE_KIND_LABELS[current.kind]}
          </div>

          <div className="space-y-3">
            <h1 className="font-editorial text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {current.title}
            </h1>
            <p className="flex flex-wrap items-center gap-2.5 text-sm font-medium text-zinc-300">
              <span>{current.creatorOrDirector}</span>
              <span className="text-zinc-600">•</span>
              <span>{current.year}</span>
              <span className="text-zinc-600">•</span>
              <span>{current.runtimeOrEpisodes}</span>
              <span className="text-zinc-600">•</span>
              <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-xs text-slate-200">
                ★ {current.communityScore.toFixed(1)} Comunidad ({current.recommendationPct}% recomienda)
              </span>
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {current.synopsis}
          </p>

          {/* Botones de acción principales */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/titulo/${current.slug}`}
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-[0_0_25px_rgba(59, 130, 246,0.35)] transition-all hover:scale-[1.02] hover:bg-amber-300"
            >
              <span>Explorar ficha completa</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/explorar"
              className="inline-flex min-h-12 items-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/10"
            >
              Catálogo completo
            </Link>
            <Link
              href="/inicio"
              className="inline-flex min-h-12 items-center px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:text-slate-200"
            >
              Ir al feed «Para ti»
            </Link>
          </div>

          {/* Selector interactivo estilo misiones NASA */}
          <div className="pt-4">
            <p className="mb-2.5 text-[11px] font-bold tracking-[0.18em] text-zinc-400 uppercase">
              Cambiar proyección destacada ({activeIndex + 1}/{titles.length})
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {titles.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex flex-col items-start rounded-xl border p-3 text-left transition-all ${ isSelected ? "border-blue-500/70 bg-blue-500/15 shadow-[0_0_20px_rgba(59, 130, 246,0.15)]" : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.07]" }`} > <span className="font-mono text-[10px] font-bold text-blue-400"> 0{idx + 1} · {TITLE_KIND_LABELS[item.kind]} </span> <span className="mt-1 line-clamp-1 text-xs font-semibold text-white"> {item.title} </span> </button> ); })} </div> </div> </div>  {/* Columna derecha: Póster protagonista con elevación 3D */} <div className="mx-auto w-full max-w-[260px] lg:max-w-[290px]"> <Link href={`/titulo/${current.slug}`}
            className="group block transform transition-all duration-500 hover:-translate-y-2 hover:rotate-1"
          >
            <div className="rounded-2xl p-1.5 ring-1 ring-white/15 bg-gradient-to-b from-white/15 to-transparent shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
              <GenerativeCover
                posterUrl={current.posterUrl}
                title={current.title}
                year={current.year}
                creatorOrDirector={current.creatorOrDirector}
                kind={current.kind}
                paletteKey={current.paletteKey}
                primaryGenre={current.genres[0]}
                size="lg"
              />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
