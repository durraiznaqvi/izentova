import { cn } from "@/lib/utils";

export default function GridBackground({
  className,
  fade = true,
}: {
  className?: string;
  fade?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 bg-grid",
        fade &&
          "[mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black_40%,transparent_100%)]",
        className
      )}
    />
  );
}
