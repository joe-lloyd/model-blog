import type { AnchorHTMLAttributes } from "react";

interface ZoomLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  photo: { full: string; width: number; height: number };
}

export function ZoomLink({ photo, children, ...props }: ZoomLinkProps) {
  return (
    <a
      {...props}
      href={photo.full}
      target="_blank"
      rel="noreferrer"
      data-pswp-width={photo.width}
      data-pswp-height={photo.height}
    >
      {children}
    </a>
  );
}
