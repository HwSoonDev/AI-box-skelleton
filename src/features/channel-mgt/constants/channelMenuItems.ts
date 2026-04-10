export const CHANNEL_MENU_ITEMS = [
  "Channel Mgt",
  "Smart Config",
  "Algorithm Capability",
  "Library Config",
  "Analysis & Statistics",
  "Data Search",
  "Platform Config",
  "Self-Learning",
  "System Config",
  "Network Config",
  "Face Monitoring Task",
] as const;

export type ChannelMenuItem = (typeof CHANNEL_MENU_ITEMS)[number];
