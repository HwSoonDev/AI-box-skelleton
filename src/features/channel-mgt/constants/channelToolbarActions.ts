export type ChannelToolbarAction = {
  label: string;
  primary?: boolean;
};

export const CHANNEL_TOOLBAR_ACTIONS: ChannelToolbarAction[] = [
  { label: "+ Add", primary: true },
  { label: "Refresh" },
  { label: "Auto Search" },
  { label: "IP Segment Search" },
  { label: "Batch Delete" },
  { label: "Video Convergence Platform Import" },
];
