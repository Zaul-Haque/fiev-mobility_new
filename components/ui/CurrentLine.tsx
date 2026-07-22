interface CurrentLineProps {
  className?: string;
  orientation?: "horizontal" | "vertical";
}

/**
 * FiEV's signature motif: a thin stroke that traces a live circuit path,
 * representing current flow through the fleet network. Used as a section
 * divider and ambient hero element. Respects prefers-reduced-motion via
 * the animate-current-flow utility (disabled globally under that media query).
 */
export default function CurrentLine({ className, orientation = "horizontal" }: CurrentLineProps) {
  if (orientation === "vertical") {
    return (
      <svg
        className={className}
        width="2"
        height="100%"
        viewBox="0 0 2 400"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <line x1="1" y1="0" x2="1" y2="400" stroke="url(#current-gradient-v)" strokeWidth="1" />
        <defs>
          <linearGradient id="current-gradient-v" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B4FF39" stopOpacity="0" />
            <stop offset="50%" stopColor="#B4FF39" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#4D7CFF" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg
      className={className}
      width="100%"
      height="2"
      viewBox="0 0 1200 2"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <line
        x1="0"
        y1="1"
        x2="1200"
        y2="1"
        stroke="url(#current-gradient-h)"
        strokeWidth="1"
        strokeDasharray="6 10"
        className="animate-current-flow"
      />
      <defs>
        <linearGradient id="current-gradient-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1C1F26" />
          <stop offset="45%" stopColor="#B4FF39" stopOpacity="0.7" />
          <stop offset="55%" stopColor="#4D7CFF" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#1C1F26" />
        </linearGradient>
      </defs>
    </svg>
  );
}
