export function ServiceCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="card p-6 transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-lg">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-black/70 dark:text-white/70">
        {description}
      </p>
    </div>
  );
}

