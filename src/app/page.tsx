import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stat } from "@/components/ui/Stat";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ReviewSlider } from "@/components/ReviewSlider";

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_circle_at_0%_0%,rgba(99,102,241,0.20),transparent_40%),radial-gradient(900px_circle_at_100%_20%,rgba(236,72,153,0.18),transparent_35%),linear-gradient(to_bottom,rgba(0,0,0,0.02),transparent_35%)] dark:bg-[radial-gradient(1200px_circle_at_0%_0%,rgba(99,102,241,0.22),transparent_40%),radial-gradient(900px_circle_at_100%_20%,rgba(236,72,153,0.16),transparent_35%),linear-gradient(to_bottom,rgba(255,255,255,0.04),transparent_35%)]">
      <Navbar />

      <main>
        <section className="pt-28 pb-14 sm:pt-32 sm:pb-20">
          <div className="container">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-3 py-1 text-sm text-black/80 backdrop-blur dark:border-white/15 dark:bg-black/40 dark:text-white/80">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Weddings • Corporate • Live Shows • Special FX
                </p>
                <h1 className="mt-5 text-3xl font-semibold tracking-tight text-black dark:text-white sm:text-5xl">
                  Ayushmann Events &amp; FX
                </h1>
                <p className="mt-4 max-w-xl text-lg leading-8 text-black/70 dark:text-white/70">
                  From “yes” to “I do” — we handle it all. End-to-end event
                  planning with décor, stage, sound &amp; lighting, and special
                  FX.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="#contact">Get a free quote</ButtonLink>
                  <ButtonLink
                    href="https://wa.me/919644321821"
                    variant="secondary"
                    external
                  >
                    WhatsApp: 9644321821
                  </ButtonLink>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
                  <Stat label="Years" value="5+" />
                  <Stat label="Rating" value="5.0★" />
                  <Stat label="Cities" value="Pan-India" />
                </div>
              </div>

              <div className="relative">
                <div className="card p-3">
                  <Image
                    src="/hero.svg"
                    alt="Stage, lights and décor for events"
                    width={1200}
                    height={900}
                    className="h-auto w-full rounded-xl"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-14 sm:py-20">
          <div className="container">
            <SectionHeading
              kicker="What we do"
              title="Services that make your event effortless"
              subtitle="Choose a full package or mix-and-match. We manage the plan, vendors, timelines, and execution."
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <ServiceCard
                title="Wedding Planning"
                description="Full wedding management: concept, vendors, timelines, and on-ground coordination."
              />
              <ServiceCard
                title="Décor & Themes"
                description="Stage, mandap, entry, floral, and themed setups crafted for photos and vibes."
              />
              <ServiceCard
                title="Sound & Lighting"
                description="PA, DJ, intelligent lights, and show lighting with proper power planning."
              />
              <ServiceCard
                title="Stage & Production"
                description="Stage fabrication, truss, LED screens, and production support for large events."
              />
              <ServiceCard
                title="Special FX"
                description="Cold pyro, CO₂ jets, fog, confetti, and special moments — safely executed."
              />
              <ServiceCard
                title="Corporate Events"
                description="Professional setups for launches, conferences, award nights, and brand activations."
              />
            </div>
          </div>
        </section>

        <section id="gallery" className="py-14 sm:py-20">
          <div className="container">
            <SectionHeading
              kicker="Work"
              title="A glimpse of our setups"
              subtitle="Replace these sample images with your real event photos anytime (just drop files in /public/gallery)."
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "/gallery/1.svg",
                "/gallery/2.svg",
                "/gallery/3.svg",
                "/gallery/4.svg",
              ].map((src, idx) => (
                <div
                  key={src}
                  className="card overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-lg"
                >
                  <Image
                    src={src}
                    alt={`Event gallery image ${idx + 1}`}
                    width={1200}
                    height={800}
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="py-14 sm:py-20">
          <div className="container">
            <SectionHeading
              kicker="Reviews"
              title="People love working with us"
              subtitle="Real words from people who trusted Ayushmann Events & FX with their celebrations."
            />

            <ReviewSlider />
          </div>
        </section>

        <section id="contact" className="py-14 sm:py-20">
          <div className="container">
            <SectionHeading
              kicker="Contact"
              title="Tell us your date — we’ll plan the rest"
              subtitle="Fast responses on WhatsApp and Instagram."
            />

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              <div className="card p-6 lg:col-span-2">
                <h3 className="text-lg font-semibold">Get in touch</h3>
                <p className="mt-1 text-sm text-black/70 dark:text-white/70">
                  Share your city, date, venue, and guest count. We’ll send a
                  tailored package.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="tel:+919644321821" variant="secondary">
                    <span className="inline-flex items-center gap-2">
                      <Image
                        src="/icons/phone.svg"
                        alt=""
                        width={22}
                        height={22}
                      />
                      <span>Call: +91 96443 21821</span>
                    </span>
                  </ButtonLink>
                  <ButtonLink
                    href="https://wa.me/919644321821"
                    external
                    className="sm:flex-1"
                  >
                    WhatsApp now
                  </ButtonLink>
                  <ButtonLink
                    href="https://instagram.com/ayushmann_events"
                    variant="secondary"
                    external
                    className="sm:flex-1"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Image
                        src="/icons/instagram.svg"
                        alt=""
                        width={22}
                        height={22}
                      />
                      <span>Instagram</span>
                    </span>
                  </ButtonLink>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-black/10 bg-white/50 p-4 text-sm dark:border-white/15 dark:bg-black/30">
                    <p className="font-medium">Address</p>
                    <p className="mt-1 text-black/70 dark:text-white/70">
                      81, 2, Nehru Nagar, Indore, Madhya Pradesh 452011
                    </p>
                  </div>
                  <div className="rounded-xl border border-black/10 bg-white/50 p-4 text-sm dark:border-white/15 dark:bg-black/30">
                    <p className="font-medium">Areas served</p>
                    <p className="mt-1 text-black/70 dark:text-white/70">
                      Ahmedabad and nearby areas (travel available)
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <h3 className="text-lg font-semibold">Find us on map</h3>
                <p className="mt-1 text-sm text-black/70 dark:text-white/70">
                  Guests can easily locate Ayushmann Events &amp; FX on Google Maps.
                </p>

                <div className="mt-4 overflow-hidden rounded-xl border border-black/10 dark:border-white/15">
                  <div className="relative h-[260px] w-full sm:h-[320px]">
                    <iframe
                      title="Ayushmann Events & FX location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58883.54169423273!2d75.81397655201899!3d22.72001247286435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd0415a4c101%3A0x9a7b149210242e9e!2sAyushmann%20Events%20%26%20SFX!5e0!3m2!1sen!2sin!4v1772218876063!5m2!1sen!2sin"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
