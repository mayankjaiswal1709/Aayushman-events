"use client";

import { useEffect, useState } from "react";
import { TestimonialCard } from "@/components/ui/TestimonialCard";

const testimonials = [
  {
    name: "Kiyan Singh",
    quote:
      "Ayushmann Events are really good in their performance. Very happy with the décor and special effects for my cousin's wedding.",
  },
  {
    name: "Tushar Malviya",
    quote:
      "They are really good in decoration and best for wedding planning. Entry with special effects was the highlight of my brother's marriage.",
  },
  {
    name: "Hritik Yadav",
    quote:
      "Special effects and management, both are worthy of praise. Team handled everything smoothly.",
  },
  {
    name: "Shruti Verma",
    quote:
      "Beautiful mandap, seamless coordination, and very professional team. Guests kept complimenting the setup.",
  },
];

export function ReviewSlider() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  const active = testimonials[index];

  useEffect(() => {
    if (testimonials.length <= 1) return;

    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 5000);

    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="mt-10">
      <div className="relative">
        <TestimonialCard name={active.name} quote={active.quote} />

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show review ${i + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  i === index
                    ? "bg-black dark:bg-white"
                    : "bg-black/20 dark:bg-white/25"
                }`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white/70 text-black/70 shadow-sm transition hover:bg-white dark:border-white/25 dark:bg-black/40 dark:text-white/80 dark:hover:bg-black"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white/70 text-black/70 shadow-sm transition hover:bg-white dark:border-white/25 dark:bg-black/40 dark:text-white/80 dark:hover:bg-black"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

