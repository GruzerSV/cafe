import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (props: P) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  width: 20,
  height: 20,
  ...props,
});

export const IconFlame = (props: P) => (
  <svg {...base(props)} fill="currentColor" stroke="none">
    <path d="M12.4 2.2c.6 3.4-3 5.1-3 8.4a2.6 2.6 0 0 0 3.6 2.4c.2 1 .7 1.8 1.6 2.4.9.6 1.4 1.4 1.4 2.5a4 4 0 0 1-8-.1c0-5.6 5.4-7.4 4.4-15.6zM9.7 21.4a6.3 6.3 0 0 0 6.6.2 7.3 7.3 0 0 1-2.9.6c-1.3 0-2.6-.2-3.7-.8z" />
  </svg>
);

export const IconBean = (props: P) => (
  <svg {...base(props)}>
    <ellipse cx="12" cy="12" rx="6.2" ry="8.6" transform="rotate(35 12 12)" />
    <path d="M8.2 6.8c2.8 2.2 1.4 4.3 3.4 6.2s4.4 1.4 4.6 4.4" />
  </svg>
);

export const IconSearch = (props: P) => (
  <svg {...base(props)}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.6 15.6 4.4 4.4" />
  </svg>
);

export const IconBasket = (props: P) => (
  <svg {...base(props)}>
    <path d="M4 9h16l-1.4 10.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 9Z" />
    <path d="M8 9V7a4 4 0 0 1 8 0v2" />
    <path d="M9.5 13v4M14.5 13v4" />
  </svg>
);

export const IconPlus = (props: P) => (
  <svg {...base(props)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconMinus = (props: P) => (
  <svg {...base(props)}>
    <path d="M5 12h14" />
  </svg>
);

export const IconClose = (props: P) => (
  <svg {...base(props)}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const IconArrowRight = (props: P) => (
  <svg {...base(props)}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const IconArrowUpRight = (props: P) => (
  <svg {...base(props)}>
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

export const IconStar = (props: P) => (
  <svg {...base(props)} fill="currentColor" stroke="none">
    <path d="M12 2.8 14.8 8.6l6.4.9-4.6 4.4 1.1 6.3L12 17.2l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9L12 2.8Z" />
  </svg>
);

export const IconCheck = (props: P) => (
  <svg {...base(props)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const IconTruck = (props: P) => (
  <svg {...base(props)}>
    <path d="M2.5 6h11v10h-11zM13.5 9.5h4.2l3 3.2v3.3h-3" />
    <circle cx="6.5" cy="17.5" r="1.9" />
    <circle cx="16.8" cy="17.5" r="1.9" />
    <path d="M8.4 17.5h6.5" />
  </svg>
);

export const IconCup = (props: P) => (
  <svg {...base(props)}>
    <path d="M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-5Z" />
    <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17" />
    <path d="M8 3.5c-.8 1-.8 1.8 0 2.8M12 3.5c-.8 1-.8 1.8 0 2.8" />
  </svg>
);

export const IconPin = (props: P) => (
  <svg {...base(props)}>
    <path d="M12 21s-6.5-5.6-6.5-10.4a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21Z" />
    <circle cx="12" cy="10.4" r="2.3" />
  </svg>
);

export const IconPhone = (props: P) => (
  <svg {...base(props)}>
    <path d="M5.5 3.5h3l1.5 4-2 1.5a12.5 12.5 0 0 0 6.5 6.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 5.7a2 2 0 0 1 2-2.2Z" />
  </svg>
);

export const IconMail = (props: P) => (
  <svg {...base(props)}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="m4.5 7.5 7.5 5.5 7.5-5.5" />
  </svg>
);

export const IconClock = (props: P) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const IconQuote = (props: P) => (
  <svg {...base(props)} fill="currentColor" stroke="none">
    <path d="M9.5 6.5c-3.2 1.6-4.8 4-4.8 7.4 0 2.3 1.4 3.8 3.4 3.8 1.8 0 3.1-1.3 3.1-3.1 0-1.7-1.2-2.9-2.9-2.9h-.5c.3-1.7 1.4-3 3.2-4L9.5 6.5Zm9 0c-3.2 1.6-4.8 4-4.8 7.4 0 2.3 1.4 3.8 3.4 3.8 1.8 0 3.1-1.3 3.1-3.1 0-1.7-1.2-2.9-2.9-2.9h-.5c.3-1.7 1.4-3 3.2-4l-1.5-1.2Z" />
  </svg>
);

export const IconRoaster = (props: P) => (
  <svg {...base(props)}>
    <circle cx="11" cy="12.5" r="7" />
    <circle cx="11" cy="12.5" r="2.6" />
    <path d="m16.5 7.5 3.5-3.5M11 5.5V3M6 19.5l-1.5 2M15 3.5 16.5 5" />
  </svg>
);

export const IconLeaf = (props: P) => (
  <svg {...base(props)}>
    <path d="M5 19C5 9 12 5 20 5c0 9-5 14-13 14" />
    <path d="M5 19c2.5-5 6-8.5 10.5-10.5" />
  </svg>
);

export const IconSpinner = (props: P) => (
  <svg {...base(props)} className={`animate-spin ${props.className ?? ""}`}>
    <path d="M12 3a9 9 0 1 0 9 9" />
  </svg>
);

export const IconTelegram = (props: P) => (
  <svg {...base(props)} fill="currentColor" stroke="none">
    <path d="m21 4.5-3.2 15.1c-.2.9-.8 1.1-1.6.7l-4.6-3.4-2.2 2.1c-.3.3-.5.5-.9.5l.3-4.6 8.4-7.6c.4-.3-.1-.5-.6-.2L6.2 13.7l-4.5-1.4c-1-.3-1-1 .2-1.4L19.6 3c.8-.3 1.6.2 1.4 1.5Z" />
  </svg>
);
