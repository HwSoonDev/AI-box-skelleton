import type { ReactNode } from "react";

import type { ChannelToolbarAction } from "../constants/channelToolbarActions";

type ChannelActionButtonProps = {
  children: ReactNode;
  primary?: boolean;
};

function ChannelActionButton({ children, primary = false }: ChannelActionButtonProps) {
  return (
    <button
      type="button"
      className={`shrink-0 cursor-pointer select-none rounded-lg border px-4 py-2.5 text-sm transition ${
        primary
          ? "border-[#2492ff] bg-[#2492ff] text-white hover:opacity-90"
          : "border-white/10 bg-[#101010] text-white/80 hover:bg-white/5 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

type ChannelToolbarProps = {
  actions?: ChannelToolbarAction[];
};

export function ChannelToolbar({ actions }: ChannelToolbarProps) {
  const list = actions ?? [];
  return (
    <div className="scrollbar-hide mb-6 flex min-w-0 flex-nowrap gap-3 overflow-x-auto pb-1">
      {list.map((a) => (
        <ChannelActionButton key={a.label} primary={a.primary}>
          {a.label}
        </ChannelActionButton>
      ))}
    </div>
  );
}
