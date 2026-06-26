"use client";

import { useState } from "react";
import LocationSearch from "./location";


export default function Home() {
  const [location, setLocation] = useState<any>(null);

  return (
    <main className="max-w-xl mx-auto mt-20 space-y-6">
      <h1 className="text-3xl font-bold">
        Google Places API (New)
      </h1>

      <LocationSearch onSelect={setLocation} />

      {location && (
        <div className="border rounded-lg p-5 space-y-2">
          <div>
            <strong>Name:</strong> {location.name}
          </div>

          <div>
            <strong>Address:</strong> {location.address}
          </div>

          <div>
            <strong>Latitude:</strong> {location.lat}
          </div>

          <div>
            <strong>Longitude:</strong> {location.lng}
          </div>

          <div>
            <strong>Place ID:</strong> {location.id}
          </div>

          <pre className="bg-gray-100 p-4 rounded mt-4 overflow-auto text-sm">
            {JSON.stringify(location, null, 2)}
          </pre>
        </div>
      )}
    </main>
  );
}