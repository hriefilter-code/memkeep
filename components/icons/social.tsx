// Minimal SVG icons for social platforms (no external deps)
import * as React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export function TikTokIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M16 4v3.5a4.5 4.5 0 0 0 4.5 4.5" />
      <path d="M12 4v9.5a4.5 4.5 0 1 1-4.5-4.5" />
    </svg>
  );
}

export function YouTubeIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="6" width="18" height="12" rx="3" />
      <path d="M11 9.5v5l3.5-2.5z" fill="currentColor" />
    </svg>
  );
}
