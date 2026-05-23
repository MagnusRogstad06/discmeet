import { AppShell } from "@/components/AppShell";

export default function ProfilPage() {
  return (
    <AppShell title="Profil">
      <div className="flex flex-col items-center rounded-2xl border border-disc-100 bg-white px-6 py-8 text-center shadow-sm">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-disc-600 text-2xl font-bold text-white">
          MB
        </div>
        <p className="mt-4 text-lg font-semibold text-disc-900">Din profil</p>
        <p className="mt-1 text-sm text-disc-500">
          Logg inn for å se statistikk og dine runder.
        </p>
      </div>
    </AppShell>
  );
}
