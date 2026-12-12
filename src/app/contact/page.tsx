import type { Metadata } from "next";

import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  FileText,
  ArrowUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Amahle Asiphile Nzama regarding Management Services graduate programmes, internships and entry-level professional opportunities.",
};

const contactDetails = [
  {
    title: "Email",
    value: "amahlenzama074@gmail.com",
    href: "mailto:amahlenzama074@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    title: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/amahle-nzama-175978331",
    icon: ExternalLink,
    external: true,
  },
  {
    title: "Phone",
    value: "076 459 1337",
    href: "tel:+27764591337",
    icon: Phone,
    external: false,
  },
];

export default function ContactPage() {
  return (
    <div className="bg-background">

      {/* PAGE INTRODUCTION */}

      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            Get in Touch
          </p>

          <h1 className="mb-8 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Contact Me
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-text-secondary">
            I am interested in graduate programmes,
            internships and entry-level opportunities
            where I can apply my Management Services
            background and continue developing my
            professional capabilities.
          </p>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-text-secondary">
            If you would like to discuss a professional
            opportunity or connect, please feel free
            to contact me using the details below.
          </p>

        </div>
      </section>

      {/* CONTACT INFORMATION */}

      <section className="bg-background-secondary py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-12 max-w-3xl">

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Contact Information
            </p>

            <h2 className="mb-6 text-3xl font-semibold text-foreground sm:text-4xl">
              Let's Connect
            </h2>

            <p className="text-lg leading-relaxed text-text-secondary">
              You can reach me through email, LinkedIn
              or telephone.
            </p>

          </div>

          {/* CONTACT CARDS */}

          <div className="grid gap-6 md:grid-cols-3">

            {contactDetails.map((contact) => {
              const Icon = contact.icon;

              return (
                <a
                  key={contact.title}
                  href={contact.href}
                  target={contact.external ? "_blank" : undefined}
                  rel={
                    contact.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group rounded-2xl border border-border bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >

                  <div className="mb-8 flex items-start justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-light text-primary">
                      <Icon size={26} strokeWidth={1.8} />
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="text-text-secondary transition-colors group-hover:text-primary"
                    />

                  </div>

                  <h3 className="mb-3 text-xl font-semibold text-foreground">
                    {contact.title}
                  </h3>

                  <p className="break-words text-sm leading-relaxed text-text-secondary">
                    {contact.value}
                  </p>

                </a>
              );
            })}

          </div>

        </div>
      </section>

      {/* LOCATION */}

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="flex max-w-3xl items-start gap-5">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
              <MapPin size={27} strokeWidth={1.8} />
            </div>

            <div>

              <h2 className="mb-5 text-3xl font-semibold text-foreground">
                Location
              </h2>

              <p className="mb-4 text-lg text-text-secondary">
                Johannesburg, Gauteng, South Africa
              </p>

              <p className="text-base leading-relaxed text-text-secondary">
                Interested in opportunities related to
                Management Services, business operations,
                process improvement, quality assurance
                and business analysis.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* CURRICULUM VITAE */}

      <section className="bg-primary-light py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mx-auto max-w-3xl text-center">

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-primary">
              <FileText size={32} strokeWidth={1.7} />
            </div>

            <h2 className="mb-6 text-3xl font-semibold text-foreground sm:text-4xl">
              Curriculum Vitae
            </h2>

            <p className="mb-8 text-lg leading-relaxed text-text-secondary">
              Download my current curriculum vitae to learn more
              about my academic background, practical experience
              and professional skills.
            </p>

            <a
            href="/documents/amahle-asiphile-nzama-cv.pdf"
            download="Amahle_Asiphile_Nzama_CV.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-hover"
            >
                <FileText size={18} />
                Download CV
            </a>              
          </div>

        </div>
      </section>

    </div>
  );
}