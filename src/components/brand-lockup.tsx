import { cn } from "@/lib/utils";
import { siteAssets } from "@/lib/site-assets";

interface BrandLockupProps {
  className?: string;
  /** `light` renders the lockup for dark surfaces such as the footer. */
  tone?: "default" | "light";
  size?: "default" | "lg";
}

export function BrandLockup({ className, tone = "default", size = "default" }: BrandLockupProps) {
  return (
    <span
      className={cn(
        "brand-lockup",
        tone === "light" && "brand-lockup--on-dark",
        size === "lg" && "brand-lockup--lg",
        className,
      )}
    >
      <img
        className="brand-lockup__mark"
        src={siteAssets.logoMark}
        alt=""
        aria-hidden="true"
        width={848}
        height={530}
        decoding="async"
      />
      <span className="brand-lockup__type">
        <span className="brand-lockup__name">KanProkaGno</span>
        <span className="brand-lockup__descriptor">Innovation Private Limited</span>
      </span>
    </span>
  );
}
