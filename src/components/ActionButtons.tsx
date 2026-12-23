import Link from "next/link";
import { ArrowUpRight, CornerDownRight } from "lucide-react";

interface SplitActionButtonProps {
  href: string;
  label: string;
  variant?: "crimson" | "dark" | "light";
  icon?: "arrow-up-right" | "corner-down-right";
  className?: string;
}

/**
 * Signature editorial split-icon button inspired by the SUPERMOON reference:
 * label | 1px vertical divider | animated arrow.
 */
export function SplitActionButton({
  href,
  label,
  variant = "crimson",
  icon = "arrow-up-right",
  className = "",
}: SplitActionButtonProps) {
  const styles = {
    crimson:
      "bg-[#D92D20] text-white hover:bg-[#B42318] border border-transparent",
    dark: "bg-[#18181B] text-white hover:bg-[#27272A] border border-transparent",
    light:
      "bg-white text-[#111111] hover:bg-[#F4F4F5] border border-black/[0.09]",
  }[variant];

  const dividerColor =
    variant === "light" ? "bg-black/[0.1]" : "bg-white/25";

  return (
    <Link
      href={href}
      className={`group inline-flex items-center rounded-xl text-[13px] font-medium transition-all duration-200 ${styles} ${className}`}
    >
      <span className="px-4 py-2.5">{label}</span>
      <span className={`h-4 w-px ${dividerColor}`} aria-hidden="true" />
      <span className="px-3 py-2.5">
        {icon === "arrow-up-right" ? (
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        ) : (
          <CornerDownRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        )}
      </span>
    </Link>
  );
}

interface ExploreMicroButtonProps {
  href: string;
  label?: string;
}

/**
 * Outlined bottom-right card action button ("Explore ↗") from the Research card pattern.
 */
export function ExploreMicroButton({
  href,
  label = "Explore",
}: ExploreMicroButtonProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 rounded-lg border border-black/[0.09] bg-white px-3.5 py-2 text-xs font-medium text-[#111111] transition-all duration-200 hover:border-black/20 hover:bg-[#F7F6F2]"
    >
      <span>{label}</span>
      <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]" />
    </Link>
  );
}
