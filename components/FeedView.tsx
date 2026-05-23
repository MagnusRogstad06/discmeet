"use client";

import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { RoundCard } from "@/components/RoundCard";
import { mockRounds } from "@/lib/mockRounds";

type FeedTab = "alle" | "venner";

const tabs: { id: FeedTab; label: string }[] = [
  { id: "alle", label: "Alle" },
  { id: "venner", label: "Venner" },
];

export function FeedView() {
  const [activeTab, setActiveTab] = useState<FeedTab>("alle");

  return (
    <AppShell
      title="Kommende runder"
      subtitle="Finn spillere i nærheten"
      belowTitle={
        <div className="flex gap-6" role="tablist" aria-label="Filtrer runder">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-b-2 border-disc-600 text-disc-600"
                    : "border-b-2 border-transparent text-disc-500 hover:text-disc-800"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      }
    >
      {activeTab === "alle" ? (
        <>
          <p className="mb-4 text-sm text-disc-600">
            {mockRounds.length} runder lagt ut i ditt område
          </p>
          <ul className="flex flex-col gap-4">
            {mockRounds.map((round) => (
              <li key={round.id}>
                <RoundCard round={round} />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-disc-200 bg-white px-6 py-16 text-center">
          <p className="text-sm leading-relaxed text-disc-600">
            Følg andre spillere for å se rundene deres her 👥
          </p>
        </div>
      )}
    </AppShell>
  );
}
