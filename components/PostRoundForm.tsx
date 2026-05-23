"use client";

import { useState } from "react";
import { osloCourses, type OsloCourse } from "@/lib/courses";

const formats = [
  { id: "singles", label: "Singles" },
  { id: "doubles", label: "Doubles" },
  { id: "scramble", label: "Scramble" },
  { id: "practice", label: "Practice" },
] as const;

const skillLevels = [
  { id: "nybegynner", label: "Nybegynner" },
  { id: "middels", label: "Middels" },
  { id: "erfaren", label: "Erfaren" },
  { id: "alle", label: "Alle velkomne" },
] as const;

const maxPlayerOptions = [2, 3, 4, 5, 6, 7, 8] as const;

function FieldLabel({
  children,
  htmlFor,
}: {
  children: React.ReactNode;
  htmlFor?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-sm font-medium text-disc-900"
    >
      {children}
    </label>
  );
}

function FieldHint({ children }: { children: React.ReactNode }) {
  return <p className="mt-1 text-xs text-disc-500">{children}</p>;
}

export function PostRoundForm() {
  const [course, setCourse] = useState<OsloCourse>(osloCourses[0]);
  const [dateTime, setDateTime] = useState("");
  const [format, setFormat] = useState<(typeof formats)[number]["id"]>(
    "singles",
  );
  const [skillLevel, setSkillLevel] = useState<
    (typeof skillLevels)[number]["id"]
  >("alle");
  const [isOpenRound, setIsOpenRound] = useState(false);
  const [maxPlayers, setMaxPlayers] = useState<number>(4);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-disc-200 bg-white px-6 py-12 text-center">
        <span className="mb-3 text-4xl" aria-hidden>
          ✓
        </span>
        <p className="font-semibold text-disc-900">Runden er lagt ut!</p>
        <p className="mt-1 text-sm text-disc-500">
          Andre spillere kan nå finne og bli med på runden din.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-medium text-disc-600 underline-offset-2 hover:underline"
        >
          Legg ut en ny runde
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <section className="rounded-2xl border border-disc-200 bg-white p-4">
        <FieldLabel htmlFor="course">Bane</FieldLabel>
        <select
          id="course"
          value={course}
          onChange={(e) => setCourse(e.target.value as OsloCourse)}
          className="w-full rounded-xl border border-disc-200 bg-disc-50 px-3 py-3 text-sm text-disc-900 outline-none focus:border-disc-600 focus:ring-2 focus:ring-disc-600/20"
        >
          {osloCourses.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </section>

      <section className="rounded-2xl border border-disc-200 bg-white p-4">
        <FieldLabel htmlFor="datetime">Dato og tid</FieldLabel>
        <input
          id="datetime"
          type="datetime-local"
          required
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
          className="w-full rounded-xl border border-disc-200 bg-disc-50 px-3 py-3 text-sm text-disc-900 outline-none focus:border-disc-600 focus:ring-2 focus:ring-disc-600/20"
        />
      </section>

      <section className="rounded-2xl border border-disc-200 bg-white p-4">
        <FieldLabel>Format</FieldLabel>
        <div className="grid grid-cols-2 gap-2">
          {formats.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFormat(f.id)}
              className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors ${
                format === f.id
                  ? "border-disc-600 bg-disc-600 text-white"
                  : "border-disc-200 bg-disc-50 text-disc-700 hover:border-disc-400"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-disc-200 bg-white p-4">
        <FieldLabel>Ferdighetsnivå</FieldLabel>
        <div className="flex flex-wrap gap-2">
          {skillLevels.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSkillLevel(s.id)}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                skillLevel === s.id
                  ? "border-disc-600 bg-disc-100 text-disc-800"
                  : "border-disc-200 bg-disc-50 text-disc-600 hover:border-disc-400"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-disc-200 bg-white p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <FieldLabel>Åpen runde</FieldLabel>
            <FieldHint>Ingen maksgrense på antall spillere</FieldHint>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={isOpenRound}
            onClick={() => setIsOpenRound((v) => !v)}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
              isOpenRound ? "bg-disc-600" : "bg-disc-200"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                isOpenRound ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {!isOpenRound && (
          <div className="mt-4 border-t border-disc-100 pt-4">
            <FieldLabel htmlFor="max-players">Maks antall spillere</FieldLabel>
            <select
              id="max-players"
              value={maxPlayers}
              onChange={(e) => setMaxPlayers(Number(e.target.value))}
              className="w-full rounded-xl border border-disc-200 bg-disc-50 px-3 py-3 text-sm text-disc-900 outline-none focus:border-disc-600 focus:ring-2 focus:ring-disc-600/20"
            >
              {maxPlayerOptions.map((n) => (
                <option key={n} value={n}>
                  {n} spillere
                </option>
              ))}
            </select>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-disc-200 bg-white p-4">
        <FieldLabel htmlFor="message">
          Melding{" "}
          <span className="font-normal text-disc-500">(valgfritt)</span>
        </FieldLabel>
        <textarea
          id="message"
          rows={3}
          maxLength={200}
          placeholder="F.eks. «Ta med egen disc, vi starter ved parkeringen»"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-none rounded-xl border border-disc-200 bg-disc-50 px-3 py-3 text-sm text-disc-900 placeholder:text-disc-400 outline-none focus:border-disc-600 focus:ring-2 focus:ring-disc-600/20"
        />
        <FieldHint>{message.length}/200 tegn</FieldHint>
      </section>

      <button
        type="submit"
        className="w-full rounded-xl bg-[#166534] py-3.5 text-sm font-semibold text-white shadow-md shadow-[#166534]/25 transition-colors hover:bg-[#14532d] active:scale-[0.98]"
      >
        Legg ut runden
      </button>
    </form>
  );
}
