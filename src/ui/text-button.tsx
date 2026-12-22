import type { ReactNode } from "react";

interface TextButtonProps {
  onClick: () => void;
  children: ReactNode;
}

export function TextButton({ onClick, children }: TextButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-bone underline decoration-haze underline-offset-4 hover:decoration-bone"
    >
      {children}
    </button>
  );
}
