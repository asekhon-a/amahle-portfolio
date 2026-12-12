import type { Metadata } from "next";

import {
  Award,
  GraduationCap,
  BookOpen,
  TrendingUp,
  CheckCircle2,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Certifications & Professional Development",
  description:
    "Explore the academic background and ongoing professional development of Amahle Asiphile Nzama, who completed Management Services studies at the University of Johannesburg in 2026.",
};

export default function CertificationsPage() {
  return (
    <div className="bg-background">

      {/* PAGE INTRODUCTION */}

      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            Continuous Learning
          </p>

          <h1 className="mb-8 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Certifications & Professional Development
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-text-secondary">
            My professional development journey is focused on
            building practical knowledge, strengthening my
            capabilities and preparing for opportunities
            in business operations, management and analysis.
          </p>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-text-secondary">
            Having completed my Management Services studies
            at the University of Johannesburg in 2026,
            I am continuing to develop my skills through
            independent learning and practical portfolio projects.
          </p>

        </div>
      </section>

      {/* ACADEMIC QUALIFICATION */}

      <section className="bg-background-secondary py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-12 max-w-3xl">

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Academic Foundation
            </p>

            <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
              Academic Qualification
            </h2>

          </div>

          <article className="max-w-4xl rounded-2xl border border-border bg-white p-8 sm:p-10">

            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">

              {/* QUALIFICATION ICON */}

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                <GraduationCap size={32} strokeWidth={1.7} />
              </div>

              {/* QUALIFICATION DETAILS */}

              <div className="flex-1">

                {/* STATUS BADGES */}

                <div className="mb-5 flex flex-wrap items-center gap-3">

                  <span className="inline-flex items-center gap-2 rounded-full bg-primary-light px-3 py-1.5 text-xs font-semibold text-primary">
                    <CheckCircle2 size={15} />
                    Studies Completed
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full bg-background-secondary px-3 py-1.5 text-xs font-medium text-text-secondary">
                    <CalendarDays size={15} />
                    Expected Graduation: 2027
                  </span>

                </div>

                {/* QUALIFICATION */}

                <h3 className="mb-3 text-2xl font-semibold text-foreground">
                  Diploma in Management Services
                </h3>

                <p className="mb-3 font-medium text-primary">
                  University of Johannesburg
                </p>

                <p className="mb-6 text-sm font-medium text-text-secondary">
                  Study Period: 2023–2026
                </p>

                {/* DESCRIPTION */}

                <p className="mb-5 text-base leading-relaxed text-text-secondary">
                  I completed my Management Services studies
                  at the University of Johannesburg in 2026.
                  My academic background provided exposure
                  to organisational operations, business
                  processes, quality management and
                  operational improvement.
                </p>

                <p className="text-sm leading-relaxed text-text-secondary">
                  My formal graduation is expected in 2027,
                  when I anticipate receiving my diploma.
                </p>

              </div>

            </div>

          </article>

        </div>
      </section>

      {/* PROFESSIONAL CERTIFICATIONS */}

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-12 max-w-3xl">

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Professional Credentials
            </p>

            <h2 className="mb-6 text-3xl font-semibold text-foreground sm:text-4xl">
              Professional Certifications
            </h2>

            <p className="text-lg leading-relaxed text-text-secondary">
              I am currently working towards developing
              additional professional competencies and
              obtaining relevant certifications.
            </p>

          </div>

          {/* CERTIFICATIONS EMPTY STATE */}

          <div className="rounded-2xl border border-border bg-background-secondary px-8 py-16 text-center">

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-primary">
              <Award size={32} strokeWidth={1.7} />
            </div>

            <h3 className="mb-4 text-xl font-semibold text-foreground">
              Professional Certifications in Progress
            </h3>

            <p className="mx-auto max-w-xl text-base leading-relaxed text-text-secondary">
              I am working towards additional professional
              certifications to strengthen my knowledge
              and practical capabilities.
              Verified credentials will be added to this
              section as they are completed.
            </p>

          </div>

        </div>
      </section>

      {/* CONTINUOUS PROFESSIONAL DEVELOPMENT */}

      <section className="bg-primary-light py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-12 max-w-3xl">

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Growth & Development
            </p>

            <h2 className="mb-6 text-3xl font-semibold text-foreground sm:text-4xl">
              My Professional Development Journey
            </h2>

            <p className="text-lg leading-relaxed text-text-secondary">
              I am committed to continuous learning and
              developing the practical capabilities needed
              to contribute effectively in professional
              environments.
            </p>

          </div>

          {/* DEVELOPMENT CARDS */}

          <div className="grid gap-6 md:grid-cols-2">

            {/* PRACTICAL LEARNING */}

            <article className="rounded-2xl border border-border bg-white p-8">

              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
                <BookOpen size={24} />
              </div>

              <h3 className="mb-4 text-xl font-semibold text-foreground">
                Practical Learning
              </h3>

              <p className="text-sm leading-relaxed text-text-secondary">
                Developing independent portfolio projects
                that provide opportunities to apply
                Management Services principles to
                operational challenges, business processes
                and analytical problem-solving.
              </p>

            </article>

            {/* PROFESSIONAL DEVELOPMENT */}

            <article className="rounded-2xl border border-border bg-white p-8">

              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
                <TrendingUp size={24} />
              </div>

              <h3 className="mb-4 text-xl font-semibold text-foreground">
                Professional Growth
              </h3>

              <p className="text-sm leading-relaxed text-text-secondary">
                Working towards additional professional
                certifications and strengthening my
                understanding of business operations,
                process improvement, quality management
                and data analysis.
              </p>

            </article>

          </div>

        </div>
      </section>

      {/* CLOSING SECTION */}

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">

          <h2 className="mb-6 text-3xl font-semibold text-foreground">
            Continuing to Learn and Grow
          </h2>

          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-text-secondary">
            My portfolio will continue to evolve as I
            complete professional training, develop
            practical projects and gain additional experience.
          </p>

          <a
            href="mailto:amahlenzama074@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-hover"
          >
            Get in Touch
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

    </div>
  );
}