import { cn } from "@/shared/lib/cn";

import type { ChannelMenuItem } from "../constants/channelMenuItems";
import type { ReactNode, SVGProps } from "react";

type IconSvgProps = Omit<SVGProps<SVGSVGElement>, "children">;

const base = "h-4 w-4 shrink-0 text-current";

function wrap(children: ReactNode, props: IconSvgProps) {
  const { className, ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(base, className)}
      aria-hidden
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Sidebar row — chevron down (submenu / expandable) */
export function ChannelMenuChevronDownIcon(props: IconSvgProps) {
  return wrap(<path d="m6 9 6 6 6-6" />, props);
}

/** Channel Mgt — camcorder / video camera */
function IconChannelMgt(props: IconSvgProps) {
  return wrap(
    <>
      <rect x="2.5" y="7" width="11" height="9" rx="1.25" />
      <path d="M13.5 9.5 18.5 6.5v11l-5-3" />
      <circle cx="6.5" cy="11.5" r="1.25" />
    </>,
    props,
  );
}

/** Smart Config — monitor + small gear */
function IconSmartConfig(props: IconSvgProps) {
  return wrap(
    <>
      <rect x="3" y="4.5" width="13.5" height="9.5" rx="1" />
      <path d="M7 18h6.5" />
      <circle cx="17.25" cy="14.25" r="1.15" />
      <path d="M17.25 12.35v3.8M15.4 14.25h3.7M15.85 12.9l2.8 2.8M15.85 15.6l2.8-2.8" />
    </>,
    props,
  );
}

/** Algorithm Capability — isometric cube */
function IconAlgorithmCapability(props: IconSvgProps) {
  return wrap(
    <>
      <path d="M12 2.5 19.5 7.5v9L12 22l-7.5-5.5v-9z" />
      <path d="M12 12 19.5 7.5" />
      <path d="M12 12v10" />
      <path d="M12 12 4.5 7.5" />
    </>,
    props,
  );
}

/** Library Config — stacked layers */
function IconLibraryConfig(props: IconSvgProps) {
  return wrap(
    <>
      <path d="M4 16.5 12 20l8-3.5" />
      <path d="M4 12 12 15.5l8-3.5" />
      <path d="M4 7.5 12 11l8-3.5" />
    </>,
    props,
  );
}

/** Analysis & Statistics — bar chart */
function IconAnalysisStatistics(props: IconSvgProps) {
  return wrap(
    <>
      <path d="M5 20V11" />
      <path d="M12 20V5" />
      <path d="M19 20v-7" />
    </>,
    props,
  );
}

/** Data Search — magnifying glass + list lines */
function IconDataSearch(props: IconSvgProps) {
  return wrap(
    <>
      <circle cx="10" cy="9.5" r="4.5" />
      <path d="m14.5 14 4 4" />
      <path d="M3 19.5h7" />
      <path d="M3 21.5h5" />
      <path d="M3 17.5h9" />
    </>,
    props,
  );
}

/** Platform Config — circle with pulse / waveform */
function IconPlatformConfig(props: IconSvgProps) {
  return wrap(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M5 12h2l1.5-3 2.5 6 2-4 2 3 1.5-2H19" />
    </>,
    props,
  );
}

/** Self-Learning — open book */
function IconSelfLearning(props: IconSvgProps) {
  return wrap(
    <>
      <path d="M12 6.5v11" />
      <path d="M12 6.5c-2.8-1.4-5.6-1.4-8.4 0v10.2c2.8-1.4 5.6-1.4 8.4 0" />
      <path d="M12 6.5c2.8-1.4 5.6-1.4 8.4 0v10.2c-2.8-1.4-5.6-1.4-8.4 0" />
    </>,
    props,
  );
}

/** System Config — hexagon + center circle (nut / settings) */
function IconSystemConfig(props: IconSvgProps) {
  return wrap(
    <>
      <path d="M12 2.25 18.5 6v8l-6.5 3.75L5.5 14V6z" />
      <circle cx="12" cy="10" r="2.75" />
    </>,
    props,
  );
}

/** Network Config — globe */
function IconNetworkConfig(props: IconSvgProps) {
  return wrap(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c-3.5 4.5-3.5 13.5 0 18" />
      <path d="M12 3c3.5 4.5 3.5 13.5 0 18" />
    </>,
    props,
  );
}

/** Face Monitoring Task — clipboard + checklist */
function IconFaceMonitoringTask(props: IconSvgProps) {
  return wrap(
    <>
      <path d="M9 3.5h6l1 2H8z" />
      <rect x="7" y="5.5" width="10" height="15" rx="1.5" />
      <path d="M10 11.5h5.5M10 14.5h5.5M10 17.5h3.5" />
      <path d="M8.75 11.25 10 12.5l2.25-2.75" />
    </>,
    props,
  );
}

const CHANNEL_MENU_ITEM_ICONS: Record<
  ChannelMenuItem,
  (p: IconSvgProps) => ReactNode
> = {
  "Channel Mgt": IconChannelMgt,
  "Smart Config": IconSmartConfig,
  "Algorithm Capability": IconAlgorithmCapability,
  "Library Config": IconLibraryConfig,
  "Analysis & Statistics": IconAnalysisStatistics,
  "Data Search": IconDataSearch,
  "Platform Config": IconPlatformConfig,
  "Self-Learning": IconSelfLearning,
  "System Config": IconSystemConfig,
  "Network Config": IconNetworkConfig,
  "Face Monitoring Task": IconFaceMonitoringTask,
};

export function ChannelMenuItemIcon({
  item,
  ...props
}: IconSvgProps & { item: ChannelMenuItem }) {
  const Icon = CHANNEL_MENU_ITEM_ICONS[item];
  return <Icon {...props} />;
}
