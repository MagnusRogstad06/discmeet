import { AppShell } from "@/components/AppShell";

export default function VarslerPage() {
  return (
    <AppShell title="Varsler">
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-disc-200 bg-white px-6 py-16 text-center">
        <p className="font-medium text-disc-800">Ingen varsler</p>
        <p className="mt-1 text-sm text-disc-500">
          Du får beskjed når noen blir med på runden din.
        </p>
      </div>
    </AppShell>
  );
}
