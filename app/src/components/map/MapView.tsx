"use client";

import { useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { type Place, type Category } from "@/lib/data";
import MapPopupCard from "./MapPopupCard";

const categoryColors: Record<Category, string> = {
  lakes: "#38bdf8",
  mountains: "#a78bfa",
  cultural: "#fb923c",
  adventure: "#34d399",
  winter: "#60a5fa",
};

const categoryEmoji: Record<Category, string> = {
  lakes: "\u{1F30A}",
  mountains: "\u26F0\uFE0F",
  cultural: "\u{1F3DB}\uFE0F",
  adventure: "\u{1F9ED}",
  winter: "\u2744\uFE0F",
};

function createMarkerIcon(category: Category) {
  const color = categoryColors[category];
  const emoji = categoryEmoji[category];

  return L.divIcon({
    className: "",
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -42],
    html: `<div class="map-marker" style="background:${color}"><span class="map-marker-inner">${emoji}</span></div>`,
  });
}

function FitBounds({ places }: { places: Place[] }) {
  const map = useMap();

  useEffect(() => {
    if (places.length === 0) return;
    const bounds = L.latLngBounds(
      places.map((p) => [p.coordinates.lat, p.coordinates.lng])
    );
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
  }, [places, map]);

  return null;
}

interface MapViewProps {
  places: Place[];
  activePlace: string | null;
  onPlaceSelect: (id: string | null) => void;
}

export default function MapView({ places, activePlace, onPlaceSelect }: MapViewProps) {
  const markerIcons = useMemo(() => {
    const icons: Record<string, L.DivIcon> = {};
    for (const cat of Object.keys(categoryColors) as Category[]) {
      icons[cat] = createMarkerIcon(cat);
    }
    return icons;
  }, []);

  return (
    <MapContainer
      center={[41.5, 75.5]}
      zoom={7}
      className="h-full w-full"
      zoomControl={true}
      attributionControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <FitBounds places={places} />
      {places.map((place) => (
        <Marker
          key={place.id}
          position={[place.coordinates.lat, place.coordinates.lng]}
          icon={markerIcons[place.category]}
          eventHandlers={{
            click: () => onPlaceSelect(place.id),
          }}
        >
          <Popup>
            <MapPopupCard place={place} />
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
