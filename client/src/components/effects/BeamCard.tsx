import { ReactNode } from "react";

interface BeamCardProps {
  children: ReactNode;

  cyan?: boolean;
  className?: string;
}

export function BeamCard({ children, cyan, className }: BeamCardProps) {
  return (
    <div
      className={`pxc-beam-card ${cyan ? "pxc-beam-cyan" : ""} ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
