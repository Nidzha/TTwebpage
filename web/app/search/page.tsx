"use client";

import { useState } from "react";
import Link from "next/link";

const MOCK_BUSES = [
  {
    id: "1",
    name: "Force Urbania Luxury Van",
    seats: 12,
    ac: true,
    city: "New Delhi",
    operator: "Sharma Travels",
    ratePerDay: 6500,
    amenities: ["AC", "Pushback Seats", "Charging Ports", "Luggage Carrier"],
  },
  {
    id: "2",
    name: "BharatBenz 26-Seater Mini Coach",
    seats: 26,
    ac: true,
    city: "New Delhi",
    operator: "Capital Fleet Services",
    ratePerDay: 11000,
    amenities: ["AC", "LED TV", "Mic System", "First Aid Kit"],
  },
  {
    id: "3",
    name: "Tata 40-Seater Standard Bus",
    seats: 40,
    ac: false,
    city: "New Delhi",
    operator: "Metro Group Charters",
    ratePerDay: 9500,
    amenities: ["Non-AC", "Large Boot Space", "Reading Lights"],
  },
];

export default function SearchPage() {
  const [acOnly, setAcOnly] = useState(false);

  const filteredBuses = acOnly
    ? MOCK_BUSES.filter((bus) => bus.ac)
    : MOCK_BUSES;

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Available Buses in New Delhi
          </h1>
          <p className="text-sm text-gray-600">
            Showing {filteredBuses.length} verified vehicles with driver
          </p>
        </div>

        {/* Simple Filter Toggle */}
        <label className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={acOnly}
            onChange={(e) => setAcOnly(e.target.checked)}
            className="rounded text-blue-600"
          />
          <span>AC Vehicles Only</span>
        </label>
      </div>

      {/* Bus Cards List */}
      <div className="space-y-4">
        {filteredBuses.map((bus) => (
          <div
            key={bus.id}
            className="bg-white p-6 rounded-xl border border-gray-200 flex flex-col md:flex-row justify-between gap-6"
          >
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-gray-900">{bus.name}</h2>
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                  Verified Operator
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Operated by <span className="font-medium">{bus.operator}</span> • {bus.seats} Seater
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {bus.amenities.map((item) => (
                  <span
                    key={item}
                    className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-md"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between items-start md:items-end border-t md:border-t-0 pt-4 md:pt-0 border-gray-100">
              <div className="md:text-right">
                <span className="text-2xl font-bold text-gray-900">
                  ₹{bus.ratePerDay.toLocaleString()}
                </span>
                <span className="text-sm text-gray-500"> / day</span>
                <p className="text-xs text-gray-500 mt-0.5">Includes driver & 250 km/day</p>
              </div>

              <Link
                href={`/bus/${bus.id}`}
                className="mt-4 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}