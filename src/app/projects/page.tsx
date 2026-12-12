import type { Metadata } from "next";

import {
  Sprout,
  Recycle,
  PackageCheck,
  Workflow,
  ChartNoAxesCombined,
  ArrowRight,
  GraduationCap,
  ClipboardList,
  Clock3,
  LayoutGrid,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Amahle Asiphile Nzama's university Management Services practical experience and planned portfolio projects in operations, business analysis and reporting.",
};

// VERIFIED UNIVERSITY PRACTICAL ACTIVITIES

const practicalActivities = [
  {
    title: "Farm Layout and Functions",
    description:
      "Analysis of farm layout and functions during Management Services practical activities.",
    icon: LayoutGrid,
  },
  {
    title: "Waste Management",
    description:
      "Practical exposure to waste and decomposing material management.",
    icon: Recycle,
  },
  {
    title: "Operational Improvement",
    description:
      "Assisted in developing strategies to improve layout and time management.",
    icon: ClipboardList,
  },
  {
    title: "Time Studies",
    description:
      "Used time-study forms to analyse organisational functions.",
    icon: Clock3,
  },
];

// PLANNED PORTFOLIO PROJECTS

const plannedProjects = [
  {
    number: "01",
    title: "Farm Layout and Operational Analysis",
    category: "Operations Management",
    type: "University-inspired independent extension",
    description:
      "A planned case study exploring farm layout planning, operational workflows, space utilisation and opportunities for improved efficiency.",
    icon: Sprout,
  },
  {
    number: "02",
    title: "Waste Management and Composting",
    category: "Operations & Sustainability",
    type: "University-inspired independent extension",
    description:
      "A planned operational and data analysis project exploring waste management processes, composting, waste classification and opportunities for improved waste handling.",
    icon: Recycle,
  },
  {
    number: "03",
    title: "Inventory Management System",
    category: "Inventory Control",
    type: "Independent portfolio project",
    description:
      "An Excel-based inventory tracking solution covering stock movements, balances, reorder levels, low-stock alerts and operational reporting.",
    icon: PackageCheck,
  },
  {
    number: "04",
    title: "Business Process Improvement",
    category: "Business Analysis",
    type: "Independent portfolio project",
    description:
      "A planned case study involving process mapping, bottleneck identification, root-cause analysis and proposed workflow improvements.",
    icon: Workflow,
  },
  {
    number: "05",
    title: "Operations Performance Dashboard",
    category: "Business Intelligence",
    type: "Independent portfolio project",
    description:
      "A planned Power BI project focused on operational KPIs, data preparation, dashboard development and business reporting.",
    icon: ChartNoAxesCombined,
  },
];

export default function ProjectsPage() {
  return (
    <div className="bg-background">

      {/* PAGE INTRODUCTION */}

      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            My Portfolio
          </p>

          <h1 className="mb-8 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Projects & Practical Experience
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-text-secondary">
            My portfolio brings together practical activities undertaken
            during my Management Services studies at the University of
            Johannesburg and independent projects designed to strengthen
            my operational, analytical and problem-solving capabilities.
          </p>

        </div>
      </section>

      {/* UNIVERSITY PRACTICAL EXPERIENCE */}

      <section className="bg-background-secondary py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* SECTION HEADING */}

          <div className="mb-12 max-w-3xl">

            <div className="mb-5 flex items-center gap-3 text-primary">
              <GraduationCap size={26} />

              <p className="text-sm font-semibold uppercase tracking-widest">
                University Practical Experience
              </p>
            </div>

            <h2 className="mb-5 text-3xl font-semibold text-foreground sm:text-4xl">
              Management Services Practice
            </h2>

            <p className="mb-3 font-medium text-primary">
              University of Johannesburg | 2026
            </p>

            <p className="text-lg leading-relaxed text-text-secondary">
              During my Management Services studies, I participated
              in practical activities involving farm layout analysis,
              waste management, operational improvement and time studies.
              These activities provided opportunities to apply
              academic concepts to operational environments.
            </p>

          </div>

          {/* PRACTICAL ACTIVITIES */}

          <div className="grid gap-6 md:grid-cols-2">

            {practicalActivities.map((activity) => {
              const Icon = activity.icon;

              return (
                <article
                  key={activity.title}
                  className="rounded-2xl border border-border bg-white p-8"
                >

                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Icon size={24} strokeWidth={1.8} />
                  </div>

                  <h3 className="mb-4 text-xl font-semibold text-foreground">
                    {activity.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-text-secondary">
                    {activity.description}
                  </p>

                </article>
              );
            })}

          </div>

          {/* EXPERIENCE NOTE */}

          <div className="mt-10 rounded-xl border border-border bg-white p-6">

            <div className="flex items-start gap-4">

              <BookOpen
                size={24}
                className="mt-1 shrink-0 text-primary"
              />

              <p className="text-sm leading-relaxed text-text-secondary">
                The activities above are based on my documented
                university practical experience. Detailed project
                findings and supporting materials will be added
                when they have been reviewed and verified.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* PLANNED PORTFOLIO PROJECTS */}

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* SECTION INTRODUCTION */}

          <div className="mb-14 max-w-3xl">

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Portfolio Development
            </p>

            <h2 className="mb-6 text-3xl font-semibold text-foreground sm:text-4xl">
              Planned Portfolio Projects
            </h2>

            <p className="text-lg leading-relaxed text-text-secondary">
              These projects will build on my academic foundation
              while allowing me to develop practical capabilities
              in operational analysis, business process improvement,
              inventory management and data reporting.
            </p>

            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              University-inspired extensions will be distinguished
              from the original academic activities. Any simulated
              datasets will be clearly identified.
            </p>

          </div>

          {/* PROJECT CARDS */}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {plannedProjects.map((project) => {
              const Icon = project.icon;

              return (
                <article
                  key={project.number}
                  className="flex h-full flex-col rounded-2xl border border-border bg-white p-8 transition-shadow hover:shadow-md"
                >

                  {/* ICON AND NUMBER */}

                  <div className="mb-8 flex items-start justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-light text-primary">
                      <Icon size={27} strokeWidth={1.7} />
                    </div>

                    <span className="text-sm font-medium text-text-secondary">
                      {project.number}
                    </span>

                  </div>

                  {/* CATEGORY */}

                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
                    {project.category}
                  </p>

                  {/* PROJECT TITLE */}

                  <h3 className="mb-4 text-xl font-semibold text-foreground">
                    {project.title}
                  </h3>

                  {/* PROJECT TYPE */}

                  <p className="mb-4 text-xs font-medium text-primary">
                    {project.type}
                  </p>

                  {/* DESCRIPTION */}

                  <p className="mb-8 flex-grow text-sm leading-relaxed text-text-secondary">
                    {project.description}
                  </p>

                  {/* STATUS */}

                  <div className="border-t border-border pt-5">

                    <span className="inline-flex items-center gap-2 rounded-full bg-background-secondary px-3 py-1.5 text-xs font-medium text-text-secondary">
                      <span className="h-2 w-2 rounded-full bg-text-secondary" />
                      Planned
                    </span>

                  </div>

                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* CLOSING SECTION */}

      <section className="bg-primary-light py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">

          <h2 className="mb-6 text-3xl font-semibold text-foreground">
            Building Practical Capabilities
          </h2>

          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-text-secondary">
            As I complete each project, I will document
            the methodology, analysis, findings, recommendations
            and lessons learned.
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