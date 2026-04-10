"use client";

import { useState } from "react";

import {
  CHANNEL_MENU_ITEMS,
  ChannelEmptyPlaceholder,
  ChannelManagementSection,
  ChannelShellHeader,
  ChannelSidebar,
  MOCK_CHANNELS,
} from "@/features/channel-mgt";

export function HomeView() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = CHANNEL_MENU_ITEMS[activeIndex];
  const isChannelMgt = activeItem === "Channel Mgt";

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <div className="flex min-h-screen w-full min-w-[var(--app-shell-min-width)]">
        <ChannelSidebar
          items={CHANNEL_MENU_ITEMS}
          activeIndex={activeIndex}
          onSelectIndex={setActiveIndex}
        />
        <main className="flex min-h-screen min-w-0 flex-1 flex-col px-6 py-6">
          <ChannelShellHeader sectionBadge={activeItem} />
          {isChannelMgt ? (
            <ChannelManagementSection initialChannels={MOCK_CHANNELS} />
          ) : (
            <ChannelEmptyPlaceholder title={activeItem} />
          )}
        </main>
      </div>
    </div>
  );
}
