export function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card px-4 py-3 transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md">
      <p className="text-xs text-black/60 dark:text-white/60">{label}</p>
      <p className="mt-1 text-lg font-semibold text-black dark:text-white">
        {value}
      </p>
    </div>
  );
}

