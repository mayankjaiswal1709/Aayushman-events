export function SectionHeading({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-medium text-black/60 dark:text-white/60">
        {kicker}
      </p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-black dark:text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-base leading-7 text-black/70 dark:text-white/70">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

