export function TestimonialCard({
  name,
  quote,
}: {
  name: string;
  quote: string;
}) {
  return (
    <div className="card p-6 transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-lg">
      <p className="text-sm leading-7 text-black/80 dark:text-white/80">
        “{quote}”
      </p>
      <p className="mt-4 text-sm font-medium text-black dark:text-white">
        — {name}
      </p>
    </div>
  );
}

