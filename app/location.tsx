"use client";

import { APIProvider } from "@vis.gl/react-google-maps";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    google?: any;
  }
}

interface LocationResult {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
}

interface Props {
  onSelect: (location: LocationResult) => void;
}

export default function LocationSearch({ onSelect }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.google || !containerRef.current) return;

    // Load the Places library
    const g = window.google;
    if (!g) return;

    g.maps.importLibrary("places").then(() => {
      const autocomplete = new g.maps.places.PlaceAutocompleteElement();

      autocomplete.style.width = "100%";

      //   autocomplete.addEventListener(
      //     "gmp-placeselect",
      //     async (e: any) => {
      //       const place = e.detail.place;

      //       await place.fetchFields({
      //         fields: [
      //           "id",
      //           "displayName",
      //           "formattedAddress",
      //           "location",
      //         ],
      //       });

      //       onSelect({
      //         id: place.id,
      //         name: place.displayName,
      //         address: place.formattedAddress,
      //         lat: place.location.lat(),
      //         lng: place.location.lng(),
      //       });
      //     }
      //   );

      autocomplete.addEventListener("gmp-select", async (e: any) => {
        const place = e.placePrediction.toPlace();

        await place.fetchFields({
          fields: ["id", "displayName", "formattedAddress", "location"],
        });

        const result = {
          id: place.id,
          name: place.displayName,
          address: place.formattedAddress,
          lat: place.location?.lat(),
          lng: place.location?.lng(),
        };

        onSelect(result);
      });
      containerRef.current!.appendChild(autocomplete);
    });
  }, [onSelect]);

  return (
    <APIProvider
      apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY!}
      libraries={["places"]}
      version="weekly"
    >
      <div ref={containerRef} />
    </APIProvider>
  );
}
