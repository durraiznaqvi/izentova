import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoVariant = "mark" | "horizontal" | "monochrome";

const sources: Record<LogoVariant, { src: string; width: number; height: number; alt: string }> = {
  mark: { src: "/brand/izentova-mark.png", width: 480, height: 426, alt: "Izentova Solutions" },
  horizontal: {
    src: "/brand/izentova-horizontal.png",
    width: 1200,
    height: 302,
    alt: "Izentova Solutions",
  },
  monochrome: {
    src: "/brand/izentova-monochrome.png",
    width: 480,
    height: 427,
    alt: "Izentova Solutions",
  },
};

/**
 * Izentova Solutions brand mark. Use `variant="mark"` for the compact
 * icon (nav, favicon-adjacent contexts) and `variant="horizontal"` for
 * the full lockup with wordmark.
 */
export default function Logo({
  variant = "mark",
  className,
  priority = false,
}: {
  variant?: LogoVariant;
  className?: string;
  priority?: boolean;
}) {
  const asset = sources[variant];

  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      priority={priority}
      className={cn(
        variant === "horizontal" ? "h-9 w-auto" : "h-8 w-auto",
        "object-contain drop-shadow-[0_0_18px_rgba(64,224,255,0.18)]",
        className
      )}
    />
  );
}
