import type { ChannelRecord } from "../types";

export const MOCK_CHANNELS: ChannelRecord[] = [
  {
    id: 1,
    name: "fume",
    status: "Offline(Network Disconnected)",
    ip: "192.168.0.18",
    rtsp: "rtsp://192.168.0.18:8086/11",
    protocol: "rtsp",
    enabled: true,
    alarmType: "Fume Detection",
  },
  {
    id: 2,
    name: "falldown",
    status: "Offline(Network Disconnected)",
    ip: "192.168.0.18",
    rtsp: "rtsp://192.168.0.18:8086/falldown_c1112",
    protocol: "rtsp",
    enabled: true,
    alarmType: "Fall Detection",
  },
  {
    id: 3,
    name: "CAMERA",
    status: "Online",
    ip: "192.168.0.64",
    rtsp: "rtsp://192.168.0.64:554/Streaming/Channels/102",
    protocol: "rtsp",
    enabled: true,
    alarmType: "Face Detection",
  },
  {
    id: 4,
    name: "fire",
    status: "Online",
    ip: "192.168.0.18",
    rtsp: "rtsp://192.168.0.18:8086/fire_short_c",
    protocol: "rtsp",
    enabled: true,
    alarmType: "Fire Detection",
  },
];
