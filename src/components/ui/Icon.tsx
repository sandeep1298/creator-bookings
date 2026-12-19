/* eslint-disable @next/next/no-img-element -- exported Figma icons at their exact sizes (static SVG, no optimisation needed) */

interface IconProps {
  src: string;
  size: number;
  className?: string;
}

/**
 * Decorative Figma icon. Always `alt=""`: every icon in the design sits next to visible text or inside a control
 * with its own accessible name. `max-width: none` stops the global img reset collapsing icons in shrink-to-fit flex items.
 */
export function Icon({ src, size, className }: IconProps) {
  return <img src={src} alt="" width={size} height={size} className={className} style={{ flex: "none", maxWidth: "none" }} />;
}
