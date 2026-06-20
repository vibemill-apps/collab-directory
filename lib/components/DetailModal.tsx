"use client";

import { MusicianProfile } from "@/lib/data";

interface DetailModalProps {
  musician: MusicianProfile;
  onClose: () => void;
}

export default function DetailModal({ musician, onClose }: DetailModalProps) {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-xl font-bold shrink-0">
            {musician.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold text-gray-900">{musician.name}</h2>
            <p className="text-indigo-600 font-medium">{musician.instrument}</p>
            <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
              <span>{musician.location}</span>
              <span>·</span>
              <span>${musician.rate}/hr</span>
              <span>·</span>
              <span className="flex items-center gap-0.5">
                <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {musician.rating.toFixed(1)} ({musician.pastCollaborators} collaborations)
              </span>
            </div>
          </div>
        </div>

        {musician.audioClip && (
          <div className="mt-4 bg-gray-50 rounded-lg p-3">
            <p className="text-sm font-medium text-gray-700 mb-2">Audio Sample</p>
            <div className="bg-gray-200 h-10 rounded flex items-center justify-center text-gray-400 text-xs">
              [Audio player placeholder — {musician.name} clip]
            </div>
          </div>
        )}

        <div className="mt-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-1">Bio</h3>
          <p className="text-sm text-gray-600">{musician.bio}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {musician.genres.map((g) => (
            <span key={g} className="bg-indigo-100 text-indigo-700 text-xs px-2.5 py-1 rounded-full">{g}</span>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-3">
          {musician.available ? (
            <span className="bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full font-medium">Available for bookings</span>
          ) : (
            <span className="bg-gray-100 text-gray-500 text-sm px-3 py-1 rounded-full">Currently unavailable</span>
          )}
          <span className="text-xs text-gray-400">Member since {musician.memberSince}</span>
        </div>

        <div className="mt-6 flex gap-3">
          <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors">
            Message
          </button>
          <button className="flex-1 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2.5 rounded-lg transition-colors">
            Book Session
          </button>
        </div>
      </div>
    </div>
  );
}
