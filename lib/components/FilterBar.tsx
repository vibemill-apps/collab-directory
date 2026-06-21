"use client";

import { allInstruments, allGenres } from "@/lib/data";

interface FilterBarProps {
  instrument: string;
  setInstrument: (v: string) => void;
  genre: string;
  setGenre: (v: string) => void;
  availability: string;
  setAvailability: (v: string) => void;
}

export default function FilterBar({
  instrument,
  setInstrument,
  genre,
  setGenre,
  availability,
  setAvailability,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      <select
        value={instrument}
        onChange={(e) => setInstrument(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      >
        <option value="">All Instruments</option>
        {allInstruments.map((inst) => (
          <option key={inst} value={inst}>{inst}</option>
        ))}
      </select>

      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      >
        <option value="">All Genres</option>
        {allGenres.map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>

      <select
        value={availability}
        onChange={(e) => setAvailability(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      >
        <option value="">All Availability</option>
        <option value="available">Available</option>
        <option value="unavailable">Unavailable</option>
      </select>
    </div>
  );
}
