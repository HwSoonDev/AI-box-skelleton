"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { SwitchToggle } from "@/shared/ui/SwitchToggle";

import type { ChannelRecord } from "../types";

type ChannelDataTableProps = {
  initialChannels: ChannelRecord[];
};

export function ChannelDataTable({ initialChannels }: ChannelDataTableProps) {
  const [channels, setChannels] = useState(initialChannels);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(() => new Set());
  const selectAllRef = useRef<HTMLInputElement>(null);

  const allSelected = channels.length > 0 && channels.every((c) => selectedIds.has(c.id));
  const someSelected = channels.some((c) => selectedIds.has(c.id));

  useEffect(() => {
    const el = selectAllRef.current;
    if (el) {
      el.indeterminate = someSelected && !allSelected;
    }
  }, [someSelected, allSelected]);

  const toggleSelectAll = useCallback(() => {
    setSelectedIds((prev) => {
      const ids = channels.map((c) => c.id);
      const every = ids.length > 0 && ids.every((id) => prev.has(id));
      if (every) return new Set<number>();
      return new Set(ids);
    });
  }, [channels]);

  const toggleRowSelected = useCallback((id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const setEnabled = useCallback((id: number, enabled: boolean) => {
    setChannels((prev) => prev.map((c) => (c.id === id ? { ...c, enabled } : c)));
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/8 bg-[#090909]">
      <div className="scrollbar-hide overflow-x-auto">
        <table className="min-w-[920px] w-full text-left text-sm">
          <thead className="bg-black/60 text-white/90">
            <tr className="border-b border-white/8">
              <th className="w-12 px-4 py-4">
                <input
                  ref={selectAllRef}
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleSelectAll}
                  aria-label="Select all channels"
                  className="h-4 w-4 cursor-pointer select-none rounded border-white/20 bg-transparent"
                />
              </th>
              <th className="px-4 py-4 font-semibold">Channel ID</th>
              <th className="px-4 py-4 font-semibold">Channel Name</th>
              <th className="px-4 py-4 font-semibold">Status</th>
              <th className="px-4 py-4 font-semibold">IP Address</th>
              <th className="px-4 py-4 font-semibold">rtsp</th>
              <th className="px-4 py-4 font-semibold">Protocol</th>
              <th className="px-4 py-4 font-semibold">Enabled Status</th>
              <th className="px-4 py-4 font-semibold">Alarm Type</th>
              <th className="px-4 py-4 font-semibold">Operation</th>
            </tr>
          </thead>
          <tbody>
            {channels.map((channel) => {
              const isOnline = channel.status === "Online";
              return (
                <tr
                  key={channel.id}
                  className="border-b border-white/6 text-white/85 transition hover:bg-white/[0.03]"
                >
                  <td className="px-4 py-4 align-middle">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(channel.id)}
                      onChange={() => toggleRowSelected(channel.id)}
                      aria-label={`Select ${channel.name}`}
                      className="h-4 w-4 cursor-pointer select-none rounded border-white/20 bg-transparent"
                    />
                  </td>
                  <td className="px-4 py-4 align-middle">{channel.id}</td>
                  <td className="px-4 py-4 align-middle font-medium">{channel.name}</td>
                  <td className="px-4 py-4 align-middle">
                    <span className={isOnline ? "text-[#3f9cff]" : "text-white/70"}>{channel.status}</span>
                  </td>
                  <td className="px-4 py-4 align-middle text-white/75">{channel.ip}</td>
                  <td className="max-w-[220px] px-4 py-4 align-middle text-white/75">
                    <span className="line-clamp-2 break-all">{channel.rtsp}</span>
                  </td>
                  <td className="px-4 py-4 align-middle text-white/75">{channel.protocol}</td>
                  <td className="px-4 py-4 align-middle">
                    <SwitchToggle
                      checked={channel.enabled}
                      onCheckedChange={(next) => setEnabled(channel.id, next)}
                      aria-label={`${channel.name} enabled`}
                    />
                  </td>
                  <td className="px-4 py-4 align-middle text-white/85">{channel.alarmType}</td>
                  <td className="px-4 py-4 align-middle">
                    <div className="flex items-center gap-4 whitespace-nowrap text-[#3a9eff]">
                      <button type="button" className="cursor-pointer select-none transition-colors hover:text-[#74b8ff]">
                        Analysis Config
                      </button>
                      <button type="button" className="cursor-pointer select-none transition-colors hover:text-[#74b8ff]">
                        Edit
                      </button>
                      <button type="button" className="cursor-pointer select-none transition-colors hover:text-[#74b8ff]">
                        Details
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
