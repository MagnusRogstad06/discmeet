"use client";

import { useState } from "react";
import type { Round } from "@/lib/types";
import { formatLabels, skillLabels } from "@/lib/labels";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function RoundCard({ round }: { round: Round }) {
  const [joined, setJoined] = useState(false);

  return (
    <article className="overflow-hidden rounded-2xl border border-disc-200 bg-white shadow-sm shadow-disc-900/8">
      <div className="flex items-center gap-3 border-b border-disc-100 bg-disc-50 px-4 py-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-disc-600 text-sm font-semibold text-white">
          {getInitials(round.playerName)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-disc-900">
            {round.playerName}
          </p>
          <p className="text-sm text-disc-500">arrangerer runde</p>
        </div>
      </div>

      <div className="space-y-3 px-4 py-4">
        <div className="flex items-start gap-2">
          <svg
            className="mt-0.5 h-4 w-4 shrink-0 text-disc-500"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
            />
          </svg>
          <div>
            <p className="font-medium text-disc-900">{round.courseName}</p>
            <p className="text-sm text-disc-500">{round.time}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-disc-100 px-3 py-1 text-xs font-medium text-disc-800">
            {formatLabels[round.format]}
          </span>
          <span className="rounded-full bg-disc-100 px-3 py-1 text-xs font-medium text-disc-800">
            {skillLabels[round.skillLevel]}
          </span>
          {round.spotsLeft != null && (
            <span className="rounded-full bg-disc-50 px-3 py-1 text-xs font-medium text-disc-600">
              {round.spotsLeft} plass{round.spotsLeft === 1 ? "" : "er"} igjen
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setJoined(true)}
          disabled={joined}
          className={`w-full rounded-xl py-3 text-sm font-semibold transition-all active:scale-[0.98] ${
            joined
              ? "cursor-default bg-disc-100 text-disc-600"
              : "bg-disc-600 text-white shadow-md shadow-disc-600/20 hover:bg-disc-800"
          }`}
        >
          {joined ? "Du er med!" : "Bli med"}
        </button>
      </div>
    </article>
  );
}
