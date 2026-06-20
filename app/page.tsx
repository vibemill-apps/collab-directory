"use client";

import { useState, useMemo } from "react";
import { musicians, MusicianProfile } from "@/lib/data";
import Card from "@/lib/components/Card";
import FilterBar from "@/lib/components/FilterBar";
import DetailModal from "@/lib/components/DetailModal";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedInstrument, setSelectedInstrument] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedAvailability, setSelectedAvailability] = useState("");
  const [detailId, setDetailId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>("name"); // name | rate | rating | newest

  const filtered = useMemo(() => {
    let result = musicians;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.instrument.toLowerCase().includes(q) ||
          m.genres.some((g) => g.toLowerCase().includes(q)) ||
          m.location.toLowerCase().includes(q) ||
          m.bio.toLowerCase().includes(q)
      );
    }

    if (selectedInstrument) {
      result = result.filter((m) => m.instrument === selectedInstrument);
    }

    if (selectedGenre) {
      result = result.filter((m) => m.genres.includes(selectedGenre));
    }

    if (selectedAvailability === "available") {
      result = result.filter((m) => m.available);
    } else if (selectedAvailability === "unavailable") {
      result = result.filter((m) => !m.available);
    }

    // Sort
    const sorted = [...result];
    switch (sortBy) {
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "rate":
        sorted.sort((a, b) => a.rate - b.rate);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        sorted.sort((a, b) => new Date(b.memberSince).getTime() - new Date(a.memberSince).getTime());
        break;
      default:
        break;
    }

    return sorted;
  }, [searchQuery, selectedInstrument, selectedGenre, selectedAvailability, sortBy]);

  const selectedMusician = detailId ? musicians.find((m) => m.id === detailId) : null;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900">Session Connect</h1>
          <p className="mt-1 text-gray-600">
            Verified session musicians and producers — ready to collaborate on your next track.
          </p>
          <p className="mt-1 text-sm text-indigo-600 font-medium">
            Browse {musicians.length} profiles
          </p>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-6">
          <div className="relative flex-1 w-full">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, instrument, genre, location..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg bg-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <FilterBar
              instrument={selectedInstrument}
              setInstrument={setSelectedInstrument}
              genre={selectedGenre}
              setGenre={setSelectedGenre}
              availability={selectedAvailability}
              setAvailability={setSelectedAvailability}
            />
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</p>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-500">Sort:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-2 py-1 border border-gray-300 rounded text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="name">Name A-Z</option>
              <option value="rate">Rate (low to high)</option>
              <option value="rating">Rating</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((musician) => (
            <Card key={musician.id} musician={musician} onSelect={setDetailId} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No profiles match your criteria.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedInstrument("");
                setSelectedGenre("");
                setSelectedAvailability("");
              }}
              className="mt-2 text-indigo-600 hover:text-indigo-800 text-sm"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {detailId && selectedMusician && (
        <DetailModal musician={selectedMusician} onClose={() => setDetailId(null)} />
      )}
    </main>
  );
}
