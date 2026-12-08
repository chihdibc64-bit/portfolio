import { cn } from "@/lib/utils";

interface MonogramProps {
  className?: string;
  size?: "sm" | "md";
}

/**
 * Custom geometric "HC" monogram mark for navigation and footer branding.
 */
export function Monogram({ className, size = "md" }: MonogramProps) {
  const dimensions = size === "sm" ? "h-8 w-8" : "h-9 w-9";

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-sm border border-foreground/15 bg-foreground text-background transition-colors duration-200 group-hover:border-accent group-hover:bg-accent",
        dimensions,
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="h-5 w-5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8.5 10.5V25.5M8.5 18H16.5M16.5 10.5V25.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="square"
        />
        <path
          d="M27.5 12.8C26.4 11.3 24.8 10.5 23 10.5C19.9 10.5 17.8 13.3 17.8 18C17.8 22.7 19.9 25.5 23 25.5C24.9 25.5 26.5 24.6 27.6 23"
          stroke="#DCE7DD"
          strokeWidth="2.1"
          strokeLinecap="square"
        />
      </svg>
    </span>
  );
}
