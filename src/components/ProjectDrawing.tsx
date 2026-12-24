import type { ReactNode } from "react";
import type { ProjectDrawing as DrawingName } from "@/content/portfolio";

const drawings: Record<
  DrawingName,
  { label: string; background: string; shapes: ReactNode }
> = {
  shop: {
    label: "Placeholder drawing of an online shop",
    background: "bg-mist",
    shapes: (
      <>
        <rect x="70" y="60" width="500" height="400" rx="16" fill="#FFFFFF" />
        <rect x="100" y="88" width="90" height="14" rx="7" fill="#17305C" />
        <circle cx="536" cy="95" r="12" fill="#17305C" />
        <rect x="100" y="130" width="134" height="150" rx="12" fill="#D5E5FA" />
        <circle cx="167" cy="195" r="30" fill="#17305C" />
        <rect x="100" y="296" width="90" height="12" rx="6" fill="#17305C" />
        <rect x="100" y="320" width="54" height="12" rx="6" fill="#D5E5FA" />
        <rect x="250" y="130" width="134" height="150" rx="12" fill="#D5E5FA" />
        <circle cx="317" cy="195" r="34" fill="#7DB0F2" />
        <rect x="250" y="296" width="90" height="12" rx="6" fill="#17305C" />
        <rect x="250" y="320" width="54" height="12" rx="6" fill="#D5E5FA" />
        <rect x="400" y="130" width="134" height="150" rx="12" fill="#D5E5FA" />
        <circle cx="467" cy="195" r="38" fill="#17305C" />
        <rect x="400" y="296" width="90" height="12" rx="6" fill="#17305C" />
        <rect x="400" y="320" width="54" height="12" rx="6" fill="#D5E5FA" />
      </>
    ),
  },
  dashboard: {
    label: "Placeholder drawing of a dashboard",
    background: "bg-haze",
    shapes: (
      <>
        <rect x="60" y="56" width="520" height="400" rx="16" fill="#FFFFFF" />
        <rect x="60" y="56" width="110" height="400" rx="16" fill="#D5E5FA" />
        <rect x="82" y="96" width="66" height="12" rx="6" fill="#17305C" />
        <rect x="82" y="134" width="66" height="12" rx="6" fill="#FFFFFF" />
        <rect x="82" y="172" width="66" height="12" rx="6" fill="#FFFFFF" />
        <rect x="82" y="210" width="66" height="12" rx="6" fill="#FFFFFF" />
        <rect x="82" y="248" width="66" height="12" rx="6" fill="#FFFFFF" />
        <rect x="206" y="230" width="38" height="70" rx="6" fill="#17305C" />
        <rect x="266" y="190" width="38" height="110" rx="6" fill="#17305C" />
        <rect x="326" y="210" width="38" height="90" rx="6" fill="#17305C" />
        <rect x="386" y="160" width="38" height="140" rx="6" fill="#17305C" />
        <rect x="446" y="110" width="38" height="190" rx="6" fill="#7DB0F2" />
        <rect x="506" y="180" width="38" height="120" rx="6" fill="#17305C" />
        <rect x="206" y="326" width="338" height="40" rx="10" fill="#D5E5FA" />
      </>
    ),
  },
  "phone-app": {
    label: "Placeholder drawing of a phone app",
    background: "bg-haze",
    shapes: (
      <>
        <rect x="150" y="50" width="160" height="420" rx="28" fill="#17305C" />
        <rect x="162" y="62" width="136" height="400" rx="18" fill="#FFFFFF" />
        <circle cx="230" cy="130" r="34" fill="#7DB0F2" />
        <rect x="182" y="184" width="96" height="12" rx="6" fill="#17305C" />
        <rect x="182" y="218" width="96" height="34" rx="8" fill="#D5E5FA" />
        <rect x="182" y="264" width="96" height="34" rx="8" fill="#D5E5FA" />
        <rect x="182" y="310" width="96" height="34" rx="8" fill="#D5E5FA" />
        <rect x="182" y="356" width="96" height="34" rx="8" fill="#D5E5FA" />
        <rect x="340" y="100" width="160" height="420" rx="28" fill="#17305C" />
        <rect x="352" y="112" width="136" height="400" rx="18" fill="#7DB0F2" />
        <rect x="372" y="140" width="96" height="90" rx="12" fill="#FFFFFF" />
        <rect x="372" y="248" width="96" height="12" rx="6" fill="#17305C" />
        <rect x="372" y="274" width="60" height="12" rx="6" fill="#17305C" />
        <rect x="372" y="312" width="96" height="36" rx="10" fill="#17305C" />
      </>
    ),
  },
  chat: {
    label: "Placeholder drawing of a chat",
    background: "bg-mist",
    shapes: (
      <>
        <rect x="90" y="70" width="270" height="74" rx="24" fill="#FFFFFF" />
        <rect x="118" y="100" width="180" height="14" rx="7" fill="#17305C" />
        <rect x="270" y="168" width="280" height="74" rx="24" fill="#17305C" />
        <rect x="300" y="198" width="200" height="14" rx="7" fill="#FFFFFF" />
        <rect x="90" y="266" width="220" height="74" rx="24" fill="#FFFFFF" />
        <circle cx="150" cy="303" r="10" fill="#17305C" />
        <circle cx="194" cy="303" r="10" fill="#17305C" />
        <circle cx="238" cy="303" r="10" fill="#17305C" />
      </>
    ),
  },
  map: {
    label: "Placeholder drawing of a map",
    background: "bg-mist",
    shapes: (
      <>
        <path
          d="M-20 300 C140 220 200 360 340 240 S560 120 680 150"
          fill="none"
          stroke="#B4D2F8"
          strokeWidth="46"
        />
        <path
          d="M180 -20 L300 420 M-20 110 L660 60"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="14"
        />
        <path
          d="M420 110c-40 0-66 30-66 64 0 48 66 104 66 104s66-56 66-104c0-34-26-64-66-64z"
          fill="#17305C"
        />
        <circle cx="420" cy="174" r="24" fill="#FFFFFF" />
      </>
    ),
  },
  form: {
    label: "Placeholder drawing of a form",
    background: "bg-haze",
    shapes: (
      <>
        <rect x="150" y="50" width="340" height="400" rx="16" fill="#FFFFFF" />
        <rect x="186" y="88" width="150" height="18" rx="9" fill="#17305C" />
        <rect x="186" y="132" width="268" height="40" rx="10" fill="#FFFFFF" stroke="#17305C" strokeWidth="3" />
        <rect x="186" y="190" width="268" height="40" rx="10" fill="#FFFFFF" stroke="#17305C" strokeWidth="3" />
        <rect x="186" y="248" width="268" height="40" rx="10" fill="#FFFFFF" stroke="#17305C" strokeWidth="3" />
        <rect x="186" y="316" width="268" height="46" rx="10" fill="#7DB0F2" />
        <rect x="286" y="332" width="68" height="14" rx="7" fill="#17305C" />
      </>
    ),
  },
};

/**
 * Shape of every project image box: 2.1:1, a full-width browser screenshot
 * (e.g. 1920 × 912). Drawings and screenshots share it so cards line up.
 */
export const projectFrame = "aspect-[21/10]";

/** Placeholder drawing shown on a project card until it has a screenshot. */
export function ProjectDrawing({ name }: { name: DrawingName }) {
  const drawing = drawings[name];
  return (
    <svg
      role="img"
      aria-label={drawing.label}
      viewBox="0 0 640 400"
      className={`block h-auto w-full rounded-[20px] ${projectFrame} ${drawing.background}`}
    >
      {drawing.shapes}
    </svg>
  );
}
