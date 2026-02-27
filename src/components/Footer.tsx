export function Footer() {
  return (
    <footer className="border-t border-black/10 py-10 text-sm dark:border-white/15">
      <div className="container">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-semibold">Ayushmann Events &amp; FX</p>
            <p className="mt-2 max-w-sm text-black/70 dark:text-white/70">
              End-to-end wedding and event planning with décor, production,
              sound &amp; lighting, and special FX.
            </p>
          </div>

          <div>
            <p className="font-semibold">Contact</p>
            <div className="mt-2 space-y-1 text-black/70 dark:text-white/70">
              <p>
                <a className="inline-flex items-center gap-2 underline" href="tel:+919644321821">
                  <img
                    src="/icons/phone.svg"
                    alt="Phone"
                    width={20}
                    height={20}
                  />
                  <span>+91 96443 21821</span>
                </a>
              </p>
              <p>
                <a
                  className="inline-flex items-center gap-2 underline"
                  href="https://instagram.com/ayushmann_events"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="/icons/instagram.svg"
                    alt="Instagram"
                    width={20}
                    height={20}
                  />
                  <span>@ayushmann_events</span>
                </a>
              </p>
              <p>Indore, Madhya Pradesh</p>
            </div>
          </div>

          <div>
            <p className="font-semibold">Quick links</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-black/70 dark:text-white/70">
              <a className="underline" href="#services">
                Services
              </a>
              <a className="underline" href="#gallery">
                Gallery
              </a>
              <a className="underline" href="#reviews">
                Reviews
              </a>
              <a className="underline" href="#contact">
                Contact
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center border-t border-black/10 pt-6 text-center text-black/60 dark:border-white/15 dark:text-white/60">
          <p>
            © {new Date().getFullYear()} Ayushmann Events &amp; FX. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

