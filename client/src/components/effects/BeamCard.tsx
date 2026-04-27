import { ReactNode } from "react";

interface BeamCardProps {
  children: ReactNode;
  /** Use the cyan/lilac variant instead of the default red/cyan/lilac sweep. */
  cyan?: boolean;
  className?: string;
}

/**
 * BeamCard — wraps children with a slowly-rotating conic-gradient border.
 * The animation uses the global `pxc-beam-card` utility (see index.css)
 * which is automatically disabled by `prefers-reduced-motion: reduce`.
 */
export function BeamCard({ children, cyan, className }: BeamCardProps) {
  return (
    <div
      className={`pxc-beam-card ${cyan ? "pxc-beam-cyan" : ""} ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
