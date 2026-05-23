import { BottomNav } from "./BottomNav";

export function AppShell({
  children,
  title,
  subtitle,
  belowTitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  belowTitle?: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-lg flex-col bg-disc-50">
      <div className="sticky top-0 z-40 shadow-md shadow-disc-900/15">
        <header className="border-b border-white/10 bg-disc-700 px-4 pb-3 pt-[max(1rem,env(safe-area-inset-top))] text-white">
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden>
              🥏
            </span>
            <div>
              <h1 className="text-lg font-bold tracking-tight">DiscMeet</h1>
              {subtitle && (
                <p className="text-xs text-white/70">{subtitle}</p>
              )}
            </div>
          </div>
          <h2 className="mt-3 text-xl font-semibold">{title}</h2>
        </header>
        {belowTitle && (
          <div className="border-b border-disc-200 bg-disc-50 px-4">
            {belowTitle}
          </div>
        )}
      </div>

      <main className="flex-1 px-4 py-4 pb-24">{children}</main>

      <BottomNav />
    </div>
  );
}
