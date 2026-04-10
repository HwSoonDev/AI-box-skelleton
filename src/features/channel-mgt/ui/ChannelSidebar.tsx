import type { ChannelMenuItem } from "../constants/channelMenuItems";
import { ChannelMenuChevronDownIcon, ChannelMenuItemIcon } from "./channelMenuItemIcons";

const NO_CHEVRON: ReadonlySet<string> = new Set([
  "Self-Learning",
  "Smart Config",
  "Channel Mgt",
]);

type ChannelSidebarProps = {
  items: readonly ChannelMenuItem[];
  activeIndex?: number;
  onSelectIndex?: (index: number) => void;
};

export function ChannelSidebar({ items, activeIndex = 0, onSelectIndex }: ChannelSidebarProps) {
  return (
    <aside className="w-[260px] shrink-0 border-r border-white/10 bg-[#0a0a0a] px-6 py-7">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5">
          <div className="h-4 w-5 rounded-sm border border-white/70" />
        </div>
        <span className="text-[22px] font-semibold tracking-[0.18em] text-white/90">AIbox</span>
      </div>

      <nav className="space-y-2">
        {items.map((item, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={item}
              type="button"
              onClick={() => onSelectIndex?.(index)}
              className={`flex w-full cursor-pointer select-none items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                active
                  ? "bg-white/8 text-white"
                  : "text-white/60 hover:bg-white/5 hover:text-white/90"
              }`}
            >
              <ChannelMenuItemIcon item={item} className={active ? "text-white/90" : "text-white/45"} />
              <span className="truncate">{item}</span>
              {!NO_CHEVRON.has(item) ? (
                <ChannelMenuChevronDownIcon className="ml-auto h-3.5 w-3.5 shrink-0 text-white/40" />
              ) : null}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
