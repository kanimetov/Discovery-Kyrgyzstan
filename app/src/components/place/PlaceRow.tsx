"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PlaceCard from "./PlaceCard";
import { type Place } from "@/lib/data";

interface Props {
  title: string;
  places: Place[];
}

export default function PlaceRow({ title, places }: Props) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!rowRef.current) return;
    const amount = rowRef.current.clientWidth * 0.75;
    rowRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  if (places.length === 0) return null;

  return (
    <section className="group relative">
      <h2 className="mb-3 px-6 text-xl font-semibold text-white">{title}</h2>

      {/* Arrows */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 rounded-r-lg bg-black/70 p-2 text-white opacity-0 transition group-hover:opacity-100 sm:block"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 rounded-l-lg bg-black/70 p-2 text-white opacity-0 transition group-hover:opacity-100 sm:block"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Scrollable row */}
      <div
        ref={rowRef}
        className="hide-scrollbar flex gap-3 overflow-x-auto px-6 pb-4"
      >
        {places.map((p) => (
          <PlaceCard key={p.id} place={p} />
        ))}
      </div>
    </section>
  );
}
