/** Laptop, phone and code-window drawing beside the name. */
export function HeroDrawing() {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 520" className="block h-auto w-full">
      <rect x="40" y="40" width="430" height="310" rx="22" fill="#17305C" />
      <rect x="54" y="82" width="402" height="254" rx="12" fill="#FFFFFF" />
      <circle cx="70" cy="61" r="7" fill="#7DB0F2" />
      <circle cx="94" cy="61" r="7" fill="#D5E5FA" />
      <circle cx="118" cy="61" r="7" fill="#FFFFFF" />

      <rect x="82" y="112" width="150" height="26" rx="8" fill="#17305C" />
      <rect x="82" y="152" width="210" height="12" rx="6" fill="#D5E5FA" />
      <rect x="82" y="176" width="170" height="12" rx="6" fill="#D5E5FA" />
      <rect x="82" y="212" width="110" height="36" rx="10" fill="#7DB0F2" />
      <circle cx="370" cy="190" r="60" fill="#D5E5FA" />
      <path d="M330 222l28-34 20 20 22-30 30 44z" fill="#17305C" />
      <rect x="82" y="276" width="346" height="60" rx="10" fill="#7DB0F2" />

      <rect x="390" y="170" width="170" height="310" rx="30" fill="#17305C" />
      <rect x="402" y="182" width="146" height="286" rx="20" fill="#D5E5FA" />
      <circle cx="475" cy="240" r="32" fill="#FFFFFF" />
      <path
        d="M463 240l9 9 16-18"
        fill="none"
        stroke="#17305C"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="424" y="290" width="102" height="14" rx="7" fill="#17305C" />
      <rect x="424" y="318" width="102" height="40" rx="10" fill="#FFFFFF" />
      <rect x="424" y="370" width="102" height="40" rx="10" fill="#FFFFFF" />
      <rect x="424" y="422" width="102" height="30" rx="10" fill="#7DB0F2" />

      <rect
        x="8"
        y="300"
        width="326"
        height="190"
        rx="20"
        fill="#FFFFFF"
        stroke="#17305C"
        strokeWidth="12"
      />
      <g fill="none" strokeWidth="13" strokeLinecap="round">
        <path stroke="#17305C" d="M40 346h70M136 346h110" />
        <path stroke="#3F7FDB" d="M70 382h120" />
        <path stroke="#17305C" d="M216 382h60M70 418h50" />
        <path stroke="#7DB0F2" d="M146 418h100" />
        <path stroke="#17305C" d="M40 454h90" />
      </g>
    </svg>
  );
}
