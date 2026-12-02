"use client";

import { useState } from "react";
import { PlayIcon } from "@phosphor-icons/react";

/** Turns a Loom share link into its embed link. */
export function loomEmbedUrl(url: string) {
  const id = url.match(/loom\.com\/(?:share|embed)\/([a-f0-9]{32})/)?.[1];
  return id ? `https://www.loom.com/embed/${id}?autoplay=1&hide_owner=true&hide_share=true&hideEmbedTopBar=true` : undefined;
}

/** Lite Loom embed: a play button first, the player (and Loom's scripts) load only when clicked. */
export function LoomEmbed({ title, url, playLabel }: { title: string; url: string; playLabel: string }) {
  const [playing, setPlaying] = useState(false);
  const src = loomEmbedUrl(url);
  if (!src) return null;
  return (
    <figure className="overflow-hidden rounded-2xl border border-rule bg-surface">
      <div className="relative aspect-video bg-surface-2">
        {playing ? (
          <iframe src={src} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="absolute inset-0 size-full" />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 grid place-items-center" aria-label={`${playLabel}: ${title}`}>
            <span className="grid size-16 place-items-center rounded-full bg-electric text-on-accent transition-transform group-hover:scale-105">
              <PlayIcon weight="fill" aria-hidden className="size-7" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="p-4 text-[15px] font-medium">{title}</figcaption>
    </figure>
  );
}
