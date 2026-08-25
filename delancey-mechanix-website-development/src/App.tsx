import { motion, useReducedMotion, type Variants } from "framer-motion";

const heroImage =
  "https://images.pexels.com/photos/4491918/pexels-photo-4491918.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

const services = [
  {
    title: "Webpage design",
    description:
      "Clean read-only websites, landing pages, content updates, domain setup guidance, and practical improvements for small businesses that need to be found and trusted.",
    scope: ["Single-page sites", "Copy and layout updates", "Basic SEO and launch support"],
  },
  {
    title: "Software assistance",
    description:
      "Help with everyday software problems, device setup, account workflows, document templates, backups, and the small technical blockers that slow down work.",
    scope: ["Remote or on-site help", "Workflow cleanup", "Small business tool support"],
  },
  {
    title: "Handyman work",
    description:
      "Responsive repair and maintenance for homes, rentals, shops, and offices where careful workmanship matters more than overcomplication.",
    scope: ["Repairs and installs", "Punch lists", "Seasonal maintenance"],
  },
  {
    title: "Commercial and residential construction",
    description:
      "Construction support for defined scopes, site preparation, finish work, coordination, and project labour for residential and commercial spaces in Nova Scotia.",
    scope: ["Small projects", "Fit-up support", "Permit-aware coordination"],
  },
];

const rates = [
  {
    service: "Webpage design and website updates",
    rate: "$60/hr",
    note: "Planning, layout, content edits, publishing support, and light SEO.",
  },
  {
    service: "Software assistance",
    rate: "$50/hr",
    note: "Troubleshooting, setup, training, documentation, and workflow support.",
  },
  {
    service: "Handyman service",
    rate: "$55/hr",
    note: "Repairs, installs, maintenance, and small property punch lists.",
  },
  {
    service: "Commercial and residential construction support",
    rate: "$75/hr",
    note: "Defined project labour, coordination, prep, fit-up, and finish support.",
  },
  {
    service: "After-hours or urgent appointments",
    rate: "$95/hr",
    note: "Subject to availability and confirmed in writing before work starts.",
  },
];

const policySections = [
  {
    title: "Customer service contact details",
    text: "Delancey Mechanix is based in Yarmouth NS and the surrounding area. Customer service is available by email at service@delanceymechanix.ca and by online message through @DelanceyMechanix social profiles once those profiles are active. This read-only website does not collect payments or accept orders directly.",
  },
  {
    title: "Return policy and process",
    text: "No physical goods are sold through this website. For service work, materials supplied for a job can only be returned if they are unused, uninstalled, in resale condition, and accepted by the supplier. Custom, special-order, cut, opened, or installed materials are not returnable. Email the invoice number, item details, and photos to request a return review.",
  },
  {
    title: "Refund and dispute policy",
    text: "Hourly labour already performed is generally non-refundable. If you believe an invoice is incorrect or work was not completed as agreed, email the concern within 7 calendar days with photos, invoice details, and a short description. Delancey Mechanix will review, respond within 2 business days where practical, and may correct the work, adjust the invoice, or issue an approved refund to the original payment method. Supplier charges, permit fees, rentals, travel already incurred, and approved third-party costs are not refundable unless the supplier refunds them.",
  },
  {
    title: "Cancellation policy",
    text: "Appointments should be cancelled or rescheduled at least 24 hours before the start time. Late cancellations, no-shows, or site access issues may be billed at a one-hour minimum plus non-refundable costs already incurred. Larger construction or website projects may be cancelled in writing; completed work, approved purchases, special orders, and committed third-party costs remain payable.",
  },
  {
    title: "Legal and export restrictions",
    text: "Services are offered in Nova Scotia, Canada and are subject to applicable building codes, permits, safety rules, and local requirements. Delancey Mechanix does not perform regulated electrical, plumbing, gas, oil, HVAC, structural engineering, asbestos, lead, or hazardous-material work unless completed by properly licensed professionals where required. Software and website services are not available for unlawful use, sanctioned parties, export-controlled activity, or content that violates applicable law.",
  },
  {
    title: "Terms and conditions of promotions",
    text: "There are no active promotions unless stated in writing. Any future promotion must show the offer, eligibility, service area, start date, end date, limitations, and whether it can be combined with other offers. Promotions have no cash value, are subject to availability, and may be corrected or withdrawn if posted with an obvious error.",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

const staggered: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
};

export default function App() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? "visible" : "hidden";

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5efe5] text-[#211915] antialiased">
      <section id="top" className="relative min-h-screen overflow-hidden bg-[#100d0b] text-white">
        <motion.img
          src={heroImage}
          alt="Carpentry workbench with a laptop, tools, and woodwork plans."
          className="absolute inset-0 h-full w-full object-cover"
          initial={reduceMotion ? false : { opacity: 0.88, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,10,8,0.9)_0%,rgba(13,10,8,0.72)_38%,rgba(13,10,8,0.28)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_72%,rgba(228,147,64,0.32),transparent_34%)]" />

        <div className="relative z-10 flex min-h-screen flex-col">
          <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
            <a href="#top" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.28em] text-white/90">
              <img src="/logo.png" alt="Delancey Mechanix logo" className="h-9 w-9 object-contain rounded-sm ring-1 ring-white/25" />
              Delancey Mechanix
            </a>
            <nav className="hidden items-center gap-8 text-sm text-white/76 md:flex" aria-label="Primary navigation">
              <a className="transition hover:text-white" href="#services">
                Services
              </a>
              <a className="transition hover:text-white" href="#pricing">
                Pricing
              </a>
              <a className="transition hover:text-white" href="#policies">
                Policies
              </a>
              <a className="transition hover:text-white" href="#contact">
                Contact
              </a>
            </nav>
          </header>

          <main className="mx-auto flex w-full max-w-7xl flex-1 items-end px-6 pb-14 pt-20 lg:px-10 lg:pb-20">
            <motion.div
              className="max-w-5xl"
              variants={staggered}
              initial={initial}
              animate="visible"
            >
              <motion.h1
                variants={fadeUp}
                className="max-w-4xl text-6xl font-black uppercase leading-[0.82] tracking-[-0.08em] text-white sm:text-7xl md:text-8xl lg:text-[8.8rem]"
              >
                Delancey Mechanix
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="mt-8 max-w-2xl text-2xl font-semibold leading-tight text-[#f6d4a9] md:text-4xl"
              >
                Webpages, software help, handyman fixes, and construction support by the hour.
              </motion.p>
              <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-base leading-8 text-white/78 md:text-lg">
                A practical Nova Scotia company for digital work and physical spaces, with clear CAD hourly pricing and plain-language service policies.
              </motion.p>
              <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="mailto:service@delanceymechanix.ca?subject=Project%20request%20for%20Delancey%20Mechanix"
                  className="inline-flex items-center justify-center bg-[#f6a94b] px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[#211915] transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#f6a94b] focus:ring-offset-2 focus:ring-offset-[#211915]"
                >
                  Request availability
                </a>
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center border border-white/45 px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-[#211915] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#211915]"
                >
                  View hourly rates
                </a>
              </motion.div>
            </motion.div>
          </main>
        </div>
      </section>

      <section id="services" className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="max-w-3xl"
            variants={fadeUp}
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
          >
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#9a5d25]">Services</p>
            <h2 className="mt-5 text-4xl font-black leading-none tracking-[-0.05em] text-[#211915] md:text-6xl">
              One crew-minded contact for screens, tools, and job sites.
            </h2>
          </motion.div>

          <motion.div
            className="mt-16 divide-y divide-[#211915]/18 border-y border-[#211915]/18"
            variants={staggered}
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                variants={fadeUp}
                className="grid gap-8 py-10 md:grid-cols-[0.85fr_1.15fr] md:py-12"
              >
                <div className="flex items-start gap-5">
                  <span className="mt-1 font-mono text-sm text-[#9a5d25]">0{index + 1}</span>
                  <h3 className="text-3xl font-black leading-none tracking-[-0.04em] text-[#211915] md:text-4xl">
                    {service.title}
                  </h3>
                </div>
                <div>
                  <p className="text-lg leading-8 text-[#4d4039] md:text-xl">{service.description}</p>
                  <ul className="mt-7 grid gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#211915]/76 sm:grid-cols-3">
                    {service.scope.map((item) => (
                      <li key={item} className="border-t border-[#211915]/20 pt-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="pricing" className="bg-[#17120f] px-6 py-24 text-[#f7efe4] lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end"
            variants={staggered}
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div variants={fadeUp}>
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#f6a94b]">Pricing</p>
              <h2 className="mt-5 text-4xl font-black leading-none tracking-[-0.05em] md:text-6xl">
                Hourly rates in Canadian dollars.
              </h2>
            </motion.div>
            <motion.p variants={fadeUp} className="max-w-3xl text-base leading-8 text-white/72 md:text-lg">
              Rates are market-informed for Nova Scotia using public 2025-2026 wage references from the Government of Canada Job Bank and ERI/SalaryExpert. Billable service rates are higher than employee wage figures because they include quoting time, tools, admin, insurance overhead, travel planning, and customer support.
            </motion.p>
          </motion.div>

          <motion.div
            className="mt-14 overflow-x-auto border-y border-white/18"
            variants={fadeUp}
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/18 text-sm uppercase tracking-[0.2em] text-white/58">
                  <th className="py-5 pr-6 font-semibold">Service</th>
                  <th className="px-6 py-5 font-semibold">Rate</th>
                  <th className="py-5 pl-6 font-semibold">What it covers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/12">
                {rates.map((rate) => (
                  <tr key={rate.service} className="align-top">
                    <td className="py-6 pr-6 text-xl font-bold tracking-[-0.02em] text-white">{rate.service}</td>
                    <td className="px-6 py-6 text-3xl font-black tracking-[-0.05em] text-[#f6a94b]">{rate.rate}</td>
                    <td className="py-6 pl-6 leading-7 text-white/70">{rate.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          <motion.div
            className="mt-10 grid gap-8 border-b border-white/16 pb-10 md:grid-cols-3"
            variants={staggered}
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.p variants={fadeUp} className="leading-7 text-white/68">
              HST, materials, permits, disposal, rentals, parking, ferry charges, and licensed subcontractors are extra unless a written quote says otherwise.
            </motion.p>
            <motion.p variants={fadeUp} className="leading-7 text-white/68">
              A one-hour minimum applies to most appointments. Larger scopes can be estimated after discovery, site review, or a written work description.
            </motion.p>
            <motion.p variants={fadeUp} className="leading-7 text-white/68">
              Source references include Job Bank web designer and web developer wage reports plus 2026 ERI/SalaryExpert contractor, web designer, and handyman wage data.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]"
            variants={staggered}
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <motion.div variants={fadeUp}>
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#9a5d25]">Process</p>
              <h2 className="mt-5 text-4xl font-black leading-none tracking-[-0.05em] md:text-6xl">
                Start with scope, then decide.
              </h2>
            </motion.div>
            <motion.div variants={fadeUp} className="divide-y divide-[#211915]/18 border-y border-[#211915]/18">
              {[
                ["01", "Send the problem", "Email the service needed, location, timing, photos if relevant, and any deadline."],
                ["02", "Confirm the fit", "You receive the likely hourly category, availability, and any costs that need approval first."],
                ["03", "Work by the hour", "Approved work is completed against the agreed scope, with changes confirmed before extra costs are added."],
              ].map(([number, title, text]) => (
                <div key={number} className="grid gap-5 py-7 sm:grid-cols-[6rem_1fr]">
                  <span className="font-mono text-sm text-[#9a5d25]">{number}</span>
                  <div>
                    <h3 className="text-2xl font-black tracking-[-0.04em]">{title}</h3>
                    <p className="mt-3 leading-7 text-[#4d4039]">{text}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="policies" className="bg-[#eadfce] px-6 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="max-w-4xl"
            variants={fadeUp}
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
          >
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#9a5d25]">Policies</p>
            <h2 className="mt-5 text-4xl font-black leading-none tracking-[-0.05em] md:text-6xl">
              Clear terms before work starts.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4d4039]">
              These plain-language policies are included so customers can understand refunds, cancellations, returns, restrictions, and promotion terms before booking service.
            </p>
          </motion.div>

          <motion.div
            className="mt-14 divide-y divide-[#211915]/18 border-y border-[#211915]/18"
            variants={staggered}
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
          >
            {policySections.map((policy) => (
              <motion.article key={policy.title} variants={fadeUp} className="grid gap-6 py-8 lg:grid-cols-[0.55fr_1fr]">
                <h3 className="text-2xl font-black tracking-[-0.04em] text-[#211915]">{policy.title}</h3>
                <p className="text-base leading-8 text-[#4d4039]">{policy.text}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="contact" className="px-6 py-24 lg:px-10 lg:py-32">
        <motion.div
          className="mx-auto max-w-7xl"
          variants={staggered}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeUp} className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#9a5d25]">Customer service</p>
            <h2 className="mt-5 text-4xl font-black leading-none tracking-[-0.05em] md:text-6xl">
              Contact Delancey Mechanix.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#4d4039]">
              This is a read-only informational website. No checkout, payment capture, or automated booking is active here.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-14 grid gap-0 border-y border-[#211915]/18 md:grid-cols-3 md:divide-x md:divide-[#211915]/18">
            <a
              href="mailto:service@delanceymechanix.ca?subject=Service%20request%20for%20Delancey%20Mechanix"
              className="group py-8 md:px-8 md:first:pl-0"
            >
              <span className="text-sm font-bold uppercase tracking-[0.22em] text-[#9a5d25]">Email</span>
              <span className="mt-4 block text-2xl font-black tracking-[-0.04em] text-[#211915] transition group-hover:text-[#9a5d25]">
delanceyneal@gmail.com
              </span>
              <span className="mt-3 block leading-7 text-[#4d4039]">Best for quotes, disputes, cancellation requests, and policy questions.</span>
            </a>
            <div className="border-t border-[#211915]/18 py-8 md:border-t-0 md:px-8">
              <span className="text-sm font-bold uppercase tracking-[0.22em] text-[#9a5d25]">Service area</span>
              <span className="mt-4 block text-2xl font-black tracking-[-0.04em] text-[#211915]">Yarmouth NS and surrounding area</span>
              <span className="mt-3 block leading-7 text-[#4d4039]">Residential, commercial, website, and software work within confirmed availability.</span>
            </div>
            <div className="border-t border-[#211915]/18 py-8 md:border-t-0 md:px-8 md:last:pr-0">
              <span className="text-sm font-bold uppercase tracking-[0.22em] text-[#9a5d25]">Social</span>
              <span className="mt-4 block text-2xl font-black tracking-[-0.04em] text-[#211915]">@DelanceyMechanix</span>
              <span className="mt-3 block leading-7 text-[#4d4039]">Facebook profile: https://www.facebook.com/profile.php?id=61593566079193</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <footer className="bg-[#17120f] px-6 py-8 text-white/62 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm md:flex-row md:items-center md:justify-between">
          <p>Delancey Mechanix. Nova Scotia, Canada.</p>
          <p>Read-only website. Pricing and policies should be reviewed before public launch.</p>
        </div>
      </footer>
    </div>
  );
}