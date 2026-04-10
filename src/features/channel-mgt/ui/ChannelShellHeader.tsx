import { LiveDateTimeChip } from "./LiveDateTimeChip";

type ChannelShellHeaderProps = {
  title?: string;
  sectionBadge?: string;
};

export function ChannelShellHeader({
  title = "AIBox Management System",
  sectionBadge = "Channel Mgt",
}: ChannelShellHeaderProps) {
  return (
    <header className="scrollbar-hide mb-6 flex min-w-0 flex-nowrap items-center justify-between gap-4 overflow-x-auto pb-1">
      <div className="flex shrink-0 items-center gap-6">
        <h1 className="whitespace-nowrap text-3xl font-bold tracking-[0.14em] text-white">{title}</h1>
        <span className="shrink-0 rounded-full bg-white/5 px-3 py-1 text-sm text-white/60">{sectionBadge}</span>
      </div>

      <div className="flex shrink-0 flex-nowrap items-center gap-3">
        <button
          type="button"
          className="shrink-0 cursor-pointer select-none rounded-full bg-[#2492ff] px-5 py-2 text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition hover:opacity-90"
        >
          Data Dashboard
        </button>
        <LiveDateTimeChip />
        <button
          type="button"
          className="shrink-0 cursor-pointer select-none rounded-full border border-white/10 bg-[#111111] px-5 py-2 text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
        >
          English
        </button>
        <button
          type="button"
          className="shrink-0 cursor-pointer select-none rounded-full border border-white/10 bg-[#111111] px-5 py-2 text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
        >
          Change Theme
        </button>
        <button
          type="button"
          className="shrink-0 cursor-pointer select-none rounded-full border border-white/10 bg-[#111111] px-5 py-2 text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
        >
          admin ▾
        </button>
      </div>
    </header>
  );
}
