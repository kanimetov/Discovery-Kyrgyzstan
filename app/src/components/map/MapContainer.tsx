"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { places, type Category } from "@/lib/data";
import MapSidebar from "./MapSidebar";

const MapView = dynamic(() => import("./MapView"), { ssr: false });

export default function MapPageContainer() {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [activePlace, setActivePlace] = useState<string | null>(null);

  const filteredPlaces = useMemo(
    () =>
      activeCategory
        ? places.filter((p) => p.category === activeCategory)
        : places,
    [activeCategory]
  );

  return (
    <div className="flex h-screen w-full pt-[72px]">
      <MapSidebar
        places={filteredPlaces}
        activeCategory={activeCategory}
        onCategoryChange={(cat) => {
          setActiveCategory(cat);
          setActivePlace(null);
        }}
        activePlace={activePlace}
        onPlaceSelect={setActivePlace}
      />
      <div className="relative flex-1">
        <MapView
          places={filteredPlaces}
          activePlace={activePlace}
          onPlaceSelect={setActivePlace}
        />
      </div>
    </div>
  );
}
