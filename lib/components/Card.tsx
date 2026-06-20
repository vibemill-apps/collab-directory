"use client";

import { MusicianProfile } from "@/lib/data";

export default function Card({
  musician,
  onSelect,
}: {
  musician: MusicianProfile;
  onSelect: (id: string) => void;
}) {
  return (
    <div
      onClick={() => onSelect(musician.id)}
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer p-4 border border-gray-100"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate">{musician.name}</h3>
          <p className="text-sm text-indigo-600 font-medium mt-0.5">{musician.instrument}</p>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-500 ml-2 shrink-0">
          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span>{musician.rating.toFixed(1)}</span>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {musician.genres.slice(0, 3).map((g) => (
          <span
            key={g}
            className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded-full"
          >
            {g}
          </span>
        ))}
        {musician.genres.length > 3 && (
          <span className="text-xs text-gray-400">+{musician.genres.length - 3}</span>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {musician.location}
        </div>
        {musician.available ? (
          <span className="text-green-600 font-medium">Available</span>
        ) : (
          <span className="text-gray-400">Unavailable</span>
        )}
      </div>
      <div className="mt-2 flex items-center justify-between text-xs">
        <span className="text-gray-500">${musician.rate}/hr</span>
        <span className="text-gray-400">{musician.pastCollaborators} collabs</span>
      </div>
    </div>
  );
}
