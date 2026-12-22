import type { CSSProperties, ReactNode } from "react";

export function PhotoRows({ children }: { children: ReactNode }) {
  return <div className="photo-rows">{children}</div>;
}

interface PhotoRowProps {
  slack: number;
  children: ReactNode;
}

export function PhotoRow({ slack, children }: PhotoRowProps) {
  const style: CSSProperties & Record<"--slack", number> = { "--slack": slack };
  return (
    <div className="photo-row" data-short={slack > 0 || undefined} style={style}>
      {children}
    </div>
  );
}

interface PhotoCellProps {
  width: number;
  height: number;
  children: ReactNode;
}

export function PhotoCell({ width, height, children }: PhotoCellProps) {
  const style: CSSProperties & Record<"--ratio", number> = {
    "--ratio": width / height,
  };
  return (
    <div className="photo-cell" style={style}>
      {children}
    </div>
  );
}
