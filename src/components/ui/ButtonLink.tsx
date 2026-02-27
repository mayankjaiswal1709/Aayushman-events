import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  variant?: "primary" | "secondary";
  size?: "sm" | "md";
};

export function ButtonLink({
  href,
  children,
  className,
  external,
  variant = "primary",
  size = "md",
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 hover:-translate-y-0.5 hover:shadow-md";
  const sizes = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-5 text-sm sm:text-base",
  } as const;
  const variants = {
    primary:
      "bg-black text-white hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90",
    secondary:
      "border border-black/10 bg-white/50 text-black hover:bg-white/70 dark:border-white/15 dark:bg-black/30 dark:text-white dark:hover:bg-black/40",
  } as const;

  const cls = cn(base, sizes[size], variants[variant], className);

  if (external) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a className={cls} href={href}>
        {children}
      </a>
    );
  }

  return (
    <Link className={cls} href={href}>
      {children}
    </Link>
  );
}

