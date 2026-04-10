import { CHANNEL_TOOLBAR_ACTIONS } from "../constants/channelToolbarActions";
import type { ChannelRecord } from "../types";
import { ChannelDataTable } from "./ChannelDataTable";
import { ChannelToolbar } from "./ChannelToolbar";

type ChannelManagementSectionProps = {
  title?: string;
  initialChannels: ChannelRecord[];
};

export function ChannelManagementSection({
  title = "Channel Mgt",
  initialChannels,
}: ChannelManagementSectionProps) {
  return (
    <section className="w-full min-w-0 rounded-[28px] border border-white/8 bg-[#0b0b0b] px-7 py-7 shadow-2xl shadow-black/30">
      <div className="mb-7">
        <h2 className="text-[20px] font-semibold text-white">{title}</h2>
      </div>

      <ChannelToolbar actions={CHANNEL_TOOLBAR_ACTIONS} />
      <ChannelDataTable initialChannels={initialChannels} />
    </section>
  );
}
