function GreenByteLogo({ className = "h-12 w-12" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="GreenByteRecycle logo" role="img">
      <circle cx="32" cy="32" r="30" fill="#166534" opacity="0.1" />
      <rect x="14" y="18" width="24" height="16" rx="2.5" fill="#22c55e" stroke="#166534" strokeWidth="2.5" />
      <rect x="22" y="36" width="8" height="3" rx="1.5" fill="#166534" />
      <rect x="18" y="39" width="16" height="3" rx="1.5" fill="#166534" opacity="0.85" />
      <path d="M43 18c4.8 2.1 8.4 6.1 9.9 11" stroke="#166534" strokeWidth="4" strokeLinecap="round" />
      <path d="M49 16l5 2-3 4" fill="#166534" />
      <path d="M53 34c-1.2 5.1-4.5 9.4-9.1 11.9" stroke="#166534" strokeWidth="4" strokeLinecap="round" />
      <path d="M49 46l-5 1 2 5" fill="#166534" />
      <path d="M20 48c-4.8-1.8-8.7-5.5-10.9-10.3" stroke="#166534" strokeWidth="4" strokeLinecap="round" />
      <path d="M8 40l1 5 5-2" fill="#166534" />
    </svg>
  );
}

export default function App() {
  const services = [
    {
      title: "Computer Recycling",
      description: "Safe removal and recycling of desktops, laptops, monitors, and computer accessories.",
      icon: "💻",
    },
    {
      title: "Free Pickup",
      description: "Convenient free pickup for homes, offices, schools, and small businesses across your service area.",
      icon: "🚚",
    },
    {
      title: "Data Security",
      description: "Responsible handling of storage devices with options for secure hard drive destruction.",
      icon: "🔒",
    },
    {
      title: "Business Cleanouts",
      description: "Bulk collection of retired computers, networking gear, printers, and office electronics.",
      icon: "🏢",
    },
  ];

  const steps = [
    {
      title: "Contact Us",
      description: "Call or submit a pickup request with the items you need removed.",
    },
    {
      title: "Schedule Service",
      description: "Choose a convenient time for drop-off or local pickup.",
    },
    {
      title: "We Collect",
      description: "We remove your computers and electronics quickly and professionally.",
    },
    {
      title: "Recycle Responsibly",
      description: "Reusable parts are recovered and remaining materials are handled the right way.",
    },
  ];

  const benefits = [
    "Eco-conscious computer recycling",
    "Free pickup for homes and businesses",
    "Veteran-owned service",
    "Fast, straightforward scheduling",
    "Clean, professional customer care",
    "Laptops and desktop computers",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <GreenByteLogo className="h-12 w-12" />
            <div>
              <div className="text-2xl font-extrabold tracking-tight text-green-700">GreenByteRecycle</div>
              <div className="text-sm text-slate-600">Veteran-Owned • Free Pickup • Eco-friendly recycling</div>
            </div>
          </div>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#services" className="transition hover:text-green-700">Services</a>
            <a href="#how-it-works" className="transition hover:text-green-700">How It Works</a>
            <a href="#about" className="transition hover:text-green-700">About</a>
            <a href="#contact" className="transition hover:text-green-700">Contact</a>
          </nav>
          <a
            href="tel:3343227466"
            className="rounded-2xl bg-green-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02]"
          >
            Call Now for Free Pickup
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.20),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.15),transparent_30%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-green-800">
                <GreenByteLogo className="h-6 w-6" />
                <span>Veteran-Owned • Free Pickup • Eco-Focused</span>
              </div>
              <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                Recycle computers the smart, secure, and green way.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                GreenByteRecycle helps homes, offices, and organizations responsibly dispose of old computers and electronics with dependable local service and free pickup in select areas.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="tel:3343227466"
                  className="rounded-2xl bg-green-700 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-green-200 transition hover:scale-[1.02]"
                >
                  Call Now for Free Pickup
                </a>
                <a
                  href="#services"
                  className="rounded-2xl border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-800 transition hover:border-green-500 hover:text-green-700"
                >
                  View Services
                </a>
              </div>
              <div className="mt-8 grid max-w-lg grid-cols-2 gap-4 text-sm md:grid-cols-3">
                {benefits.map((item) => (
                  <div key={item} className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[2rem] border border-green-100 bg-white p-6 shadow-2xl shadow-green-100">
                <div className="rounded-[1.5rem] bg-slate-900 p-5 text-white shadow-inner">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <div className="text-sm text-green-300">GreenByteRecycle</div>
                      <div className="text-2xl font-bold">Responsible Tech Disposal</div>
                    </div>
                    <div className="rounded-2xl bg-green-500/20 px-3 py-1 text-sm font-semibold text-green-300">
                      Eco
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl bg-white/10 p-4">
                      <div className="text-3xl">♻️</div>
                      <div className="mt-2 text-lg font-semibold">Computer Recycling</div>
                      <div className="mt-1 text-sm text-slate-300">Desktops, laptops, monitors, and more</div>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-4">
                      <div className="text-3xl">🔐</div>
                      <div className="mt-2 text-lg font-semibold">Data Security</div>
                      <div className="mt-1 text-sm text-slate-300">Secure handling for storage devices</div>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-4">
                      <div className="text-3xl">🚛</div>
                      <div className="mt-2 text-lg font-semibold">Free Pickup</div>
                      <div className="mt-1 text-sm text-slate-300">Fast free local collection</div>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-4">
                      <div className="text-3xl">🏢</div>
                      <div className="mt-2 text-lg font-semibold">Business Cleanouts</div>
                      <div className="mt-1 text-sm text-slate-300">Ideal for offices and job-site surplus</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 max-w-2xl">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">Services</div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">What GreenByteRecycle Offers</h2>
            <p className="mt-4 text-lg text-slate-600">
              Built for customers who want a reliable and environmentally responsible way to remove outdated technology.
            </p>
            <div className="mt-6 rounded-[1.5rem] border border-green-100 bg-green-50 p-5">
              <div className="text-lg font-bold text-green-800">Accepted Items</div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
                <li>Laptops</li>
                <li>Desktop Computers</li>
              </ul>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <div key={service.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="text-4xl">{service.icon}</div>
                <h3 className="mt-4 text-xl font-bold">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="bg-slate-900 py-20 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10 max-w-2xl">
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-green-300">How It Works</div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">A simple process from pickup to recycling</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {steps.map((step, index) => (
                <div key={step.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <div className="text-sm font-semibold text-green-300">Step {index + 1}</div>
                  <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">About</div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">A greener option for old technology</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              GreenByteRecycle is designed to help the community reduce electronic waste while making computer disposal simple, professional, and trustworthy.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Whether you are clearing out a home office, replacing company computers, or removing unwanted electronics, GreenByteRecycle provides a clean and dependable solution.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-green-100 bg-green-50 p-6 shadow-sm">
              <div className="text-2xl font-extrabold text-green-700">Eco-minded</div>
              <p className="mt-3 text-slate-700">Reduce landfill waste by giving electronics a responsible next step.</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-2xl font-extrabold text-slate-900">Professional</div>
              <p className="mt-3 text-slate-700">Clear communication, straightforward service, and dependable free pickup scheduling.</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-2xl font-extrabold text-slate-900">Local</div>
              <p className="mt-3 text-slate-700">Well-suited for homes, offices, schools, and small businesses in your area.</p>
            </div>
            <div className="rounded-[2rem] border border-green-100 bg-green-50 p-6 shadow-sm">
              <div className="text-2xl font-extrabold text-green-700">Trusted</div>
              <p className="mt-3 text-slate-700">Built around honest service and a clean, community-friendly brand.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="pb-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="rounded-[2rem] border border-green-100 bg-gradient-to-br from-green-700 to-emerald-600 p-8 text-white shadow-2xl shadow-green-200 md:p-12">
              <div className="grid gap-8 md:grid-cols-2 md:items-center">
                <div>
                  <div className="text-sm font-semibold uppercase tracking-[0.2em] text-green-100">Contact</div>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">Ready to recycle your old computers?</h2>
                  <p className="mt-4 text-lg leading-8 text-green-50">
                    Reach out to schedule free pickup, ask about accepted items, or request a business cleanout quote.
                  </p>
                  <div className="mt-6 space-y-3 text-green-50">
                    <div><span className="font-semibold">Phone:</span> <a href="tel:3343227466" className="underline decoration-green-200 underline-offset-4">334-322-7466</a></div>
                    <div><span className="font-semibold">Email:</span> <a href="mailto:anthonyedubose@centralalabamatech.com" className="underline decoration-green-200 underline-offset-4 break-all">anthonyedubose@centralalabamatech.com</a></div>
                    <div><span className="font-semibold">Service Area:</span> Millbrook, Montgomery, Birmingham, and surrounding areas</div>
                  </div>
                </div>
                <div className="rounded-[2rem] bg-white p-6 text-slate-900 shadow-xl">
                  <form action="https://formspree.io/f/xeepapza" method="POST" className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-slate-600">Name</label>
                      <input name="name" required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-slate-600">Phone</label>
                      <input name="phone" required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-slate-600">Items for Pickup</label>
                      <textarea name="items" rows="3" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" />
                    </div>
                    <button type="submit" className="w-full rounded-2xl bg-green-700 px-5 py-3 text-base font-semibold text-white transition hover:opacity-95">
                      Request Free Pickup
                    </button>
                  </form>
                  <div className="mt-4 text-sm text-slate-500">Or call: <a href="tel:3343227466" className="font-semibold text-green-700">334-322-7466</a></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2"><GreenByteLogo className="h-8 w-8" /><span>© 2026 GreenByteRecycle. All rights reserved.</span></div>
          <div>Veteran-owned, eco-friendly computer recycling with free pickup for laptops and desktop computers.</div>
        </div>
      </footer>
    </div>
  );
}
