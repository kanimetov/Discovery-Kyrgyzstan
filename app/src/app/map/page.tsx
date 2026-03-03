import type { Metadata } from "next";
import MapPageContainer from "@/components/map/MapContainer";

export const metadata: Metadata = {
  title: "Map — DiscoveryKG",
  description:
    "Explore Kyrgyzstan's top destinations on an interactive map. Filter by category and discover places to visit.",
};

export default function MapPage() {
  return <MapPageContainer />;
}
