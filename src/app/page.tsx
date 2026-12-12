import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ExternalLink,
  MapPin,
  Workflow,
  ChartNoAxesCombined,
  ClipboardCheck,
  Settings,
  Sprout,
  Recycle,
  PackageCheck,
  Mail,
} from "lucide-react";

// ==========================================
// PROFESSIONAL INTERESTS
// ==========================================

const professionalInterests = [
  {
    title: "Operations Management",
    description:
      "Interested in understanding operational workflows, improving resource utilisation and identifying opportunities for greater efficiency.",
    icon: Settings,
  },
  {
    title: "Business Process Analysis",
    description:
      "Exploring how business processes operate, identifying inefficiencies and developing practical approaches to process improvement.",
    icon: Workflow,
  },
  {
    title: "Quality Assurance",
    description:
      "Interested in quality management principles, operational consistency and continuous improvement within organisations.",
    icon: ClipboardCheck,
  },
  {
    title: "Data Analysis & Reporting",
    description:
      "Developing analytical capabilities to interpret information, identify patterns and support informed business decisions.",
    icon: ChartNoAxesCombined,
  },
];

// ==========================================
// SELECTED PROJECTS
// ==========================================

const selectedProjects = [
  {
    number: "01",
    title: "Farm Layout and Operational Analysis",
    category: "Operations Management",
    description:
      "A planned case study building on university practical exposure to farm layout analysis, operational workflows and opportunities for improved resource utilisation.",
    status: "Planned",
    icon: Sprout,
  },
  {
    number: "02",
    title: "Waste Management and Composting",
    category: "Operations & Sustainability",
    description:
      "A planned operational analysis exploring waste management processes, composting practices and opportunities for improved waste handling and reporting.",
    status: "Planned",
    icon: Recycle,
  },
  {
    number: "03",
    title: "Inventory Management System",
    category: "Inventory Control",
    description:
      "An independent portfolio project to develop an Excel-based inventory tracking solution covering stock movements, balances, reorder levels and reporting.",
    status: "Planned",
    icon: PackageCheck,
  },
];

export default function Home() {
  return (
    <div className="bg-background">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="mx-auto grid min-h-[80vh] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8">

        {/* LEFT SIDE */}

        <div>
          {/* Professional Label */}

          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-sm font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Management Services Graduate
          </div>

          {/* Main Heading */}

          <h1 className="mb-6 text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Amahle Asiphile
            <span className="block text-primary">
              Nzama.
            </span>
          </h1>

          {/* Professional Introduction */}

          <p className="mb-6 text-lg leading-relaxed text-text-secondary sm:text-xl">
            A Management Services graduate from the University of
            Johannesburg, with an academic foundation in operations
            management, business analysis and organisational effectiveness.
          </p>

          <p className="mb-10 text-base leading-relaxed text-text-secondary">
            Through university practical activities involving farm layout
            analysis, waste management and time studies, I gained exposure
            to examining operational processes and identifying opportunities
            for improvement. I am interested in applying this foundation
            to business operations, process improvement and analytical
            problem-solving.
          </p>

          {/* Action Buttons */}

          <div className="flex flex-wrap items-center gap-4">

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-hover"
            >
              Explore Projects
              <ArrowRight size={18} />
            </Link>

            <a
              href="https://www.linkedin.com/in/amahle-nzama-175978331"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-medium text-foreground transition-colors hover:bg-background-secondary"
            >
              <ExternalLink size={18} />
              LinkedIn Profile
            </a>

          </div>

          {/* Location */}

          <div className="mt-12 flex items-center gap-2 text-sm text-text-secondary">
            <MapPin size={17} className="text-primary" />
            Johannesburg, Gauteng, South Africa
          </div>
        </div>

        {/* RIGHT SIDE: PROFILE PHOTOGRAPH */}

        <div className="flex justify-center lg:justify-end">

          <div className="relative h-105 w-full max-w-95 overflow-hidden rounded-2xl border border-border bg-background-secondary shadow-sm sm:h-120 lg:h-130">

            <Image
              src="/images/amahle-profile.jpeg"
              alt="Portrait photograph of Amahle Asiphile Nzama"
              fill
              priority
              sizes="(max-width: 640px) 100vw, 380px"
              className="object-cover object-[center_35%]"
            />

          </div>

        </div>

      </section>

      {/* =====================================
          PROFESSIONAL INTERESTS SECTION
      ===================================== */}

      <section className="bg-background-secondary py-24">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Section Heading */}

          <div className="mb-14 max-w-2xl">

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Professional Focus
            </p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Areas of Professional Interest
            </h2>

            <p className="text-lg leading-relaxed text-text-secondary">
              My academic background in Management Services has shaped
              my interest in understanding organisational operations,
              improving business processes and using information to
              support effective decision-making.
            </p>

          </div>

          {/* Professional Interest Cards */}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {professionalInterests.map((interest) => {
              const Icon = interest.icon;

              return (
                <article
                  key={interest.title}
                  className="rounded-2xl border border-border bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >

                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>

                  <h3 className="mb-4 text-xl font-semibold text-foreground">
                    {interest.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-text-secondary">
                    {interest.description}
                  </p>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* =====================================
          SELECTED PROJECTS SECTION
      ===================================== */}

      <section className="py-24">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Section Introduction */}

          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div className="max-w-2xl">

              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
                Portfolio Development
              </p>

              <h2 className="mb-6 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Selected Projects
              </h2>

              <p className="text-lg leading-relaxed text-text-secondary">
                A growing collection of academic practical work and
                independent projects focused on understanding operational
                challenges, analysing processes and developing practical
                solutions.
              </p>

            </div>

            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 font-medium text-primary transition-colors hover:text-primary-hover"
            >
              View All Projects
              <ArrowRight size={18} />
            </Link>

          </div>

          {/* Project Cards */}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {selectedProjects.map((project) => {
              const Icon = project.icon;

              return (
                <article
                  key={project.number}
                  className="flex h-full flex-col rounded-2xl border border-border bg-white p-8 transition-shadow hover:shadow-md"
                >

                  {/* Project Number and Icon */}

                  <div className="mb-8 flex items-start justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-light text-primary">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <span className="text-sm font-medium text-text-secondary">
                      {project.number}
                    </span>

                  </div>

                  {/* Project Category */}

                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
                    {project.category}
                  </p>

                  {/* Project Title */}

                  <h3 className="mb-4 text-xl font-semibold text-foreground">
                    {project.title}
                  </h3>

                  {/* Project Description */}

                  <p className="mb-8 flex-grow text-sm leading-relaxed text-text-secondary">
                    {project.description}
                  </p>

                  {/* Project Status */}

                  <div className="border-t border-border pt-5">

                    <span className="inline-flex items-center gap-2 rounded-full bg-background-secondary px-3 py-1.5 text-xs font-medium text-text-secondary">
                      <span className="h-2 w-2 rounded-full bg-text-secondary" />
                      {project.status}
                    </span>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* =====================================
          CONTACT INVITATION SECTION
      ===================================== */}

      <section className="bg-primary-light py-24">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mx-auto max-w-3xl text-center">

            {/* Section Label */}

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Let's Connect
            </p>

            {/* Section Heading */}

            <h2 className="mb-6 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Interested in Working Together?
            </h2>

            {/* Professional Introduction */}

            <p className="mb-5 text-lg leading-relaxed text-text-secondary">
              I'm interested in graduate programmes, internships and
              entry-level opportunities where I can apply my Management
              Services background, contribute to operational improvement
              and continue developing my professional skills.
            </p>

            <p className="mb-10 text-base leading-relaxed text-text-secondary">
              I'd welcome the opportunity to connect and discuss how
              I could contribute to your organisation.
            </p>

            {/* Contact Buttons */}

            <div className="flex flex-wrap items-center justify-center gap-4">

              {/* Email Button */}

              <a
                href="mailto:amahlenzama074@gmail.com"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-hover"
              >
                <Mail size={18} />
                Get in Touch
              </a>

              {/* LinkedIn Button */}

              <a
                href="https://www.linkedin.com/in/amahle-nzama-175978331"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary px-6 py-3 font-medium text-primary transition-colors hover:bg-white"
              >
                <ExternalLink size={18} />
                Connect on LinkedIn
              </a>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}