import type { Metadata } from "next";

import {
  Settings,
  PackageCheck,
  ClipboardCheck,
  ChartNoAxesCombined,
  FolderKanban,
  Clock3,
  MessageSquare,
  Monitor,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Skills & Tools",
  description:
    "Explore the Management Services, operations, quality assurance, data analysis and professional skills of Amahle Asiphile Nzama.",
};

const skillCategories = [
  {
    title: "Management & Operations",
    description:
      "Skills related to understanding organisational operations and managing resources.",
    icon: Settings,
    skills: [
      {
        name: "Operations Management",
        icon: Settings,
      },
      {
        name: "Inventory Control",
        icon: PackageCheck,
      },
    ],
  },
  {
    title: "Quality & Analysis",
    description:
      "Skills supporting quality management and the analysis of information.",
    icon: ClipboardCheck,
    skills: [
      {
        name: "Quality Assurance",
        icon: ClipboardCheck,
      },
      {
        name: "Data Analysis",
        icon: ChartNoAxesCombined,
      },
    ],
  },
  {
    title: "Project & Professional Skills",
    description:
      "Skills supporting project activities, communication and effective time management.",
    icon: FolderKanban,
    skills: [
      {
        name: "Project Management",
        icon: FolderKanban,
      },
      {
        name: "Time Management",
        icon: Clock3,
      },
      {
        name: "Communication Skills",
        icon: MessageSquare,
      },
    ],
  },
  {
    title: "Digital Productivity",
    description:
      "Experience with office applications used for documentation, communication and everyday productivity.",
    icon: Monitor,
    skills: [
      {
        name: "Microsoft Office Applications",
        icon: Monitor,
      },
    ],
  },
];

export default function SkillsPage() {
  return (
    <div className="bg-background">

      {/* PAGE INTRODUCTION */}

      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            Professional Capabilities
          </p>

          <h1 className="mb-8 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Skills & Tools
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-text-secondary">
            My Management Services background has introduced me to
            different areas of organisational management, operational
            analysis, quality assurance and professional communication.
          </p>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-text-secondary">
            The skills presented below reflect the competencies
            identified in my curriculum vitae. I aim to continue
            strengthening these capabilities through practical
            projects and professional development.
          </p>

        </div>
      </section>

      {/* SKILLS CATEGORIES */}

      <section className="bg-background-secondary py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-14 max-w-3xl">

            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Core Competencies
            </p>

            <h2 className="mb-6 text-3xl font-semibold text-foreground sm:text-4xl">
              Areas of Knowledge & Capability
            </h2>

            <p className="text-lg leading-relaxed text-text-secondary">
              A combination of management, analytical,
              organisational and professional skills developed
              through academic learning and practical exposure.
            </p>

          </div>

          {/* SKILL CATEGORY CARDS */}

          <div className="grid gap-6 md:grid-cols-2">

            {skillCategories.map((category) => {
              const CategoryIcon = category.icon;

              return (
                <article
                  key={category.title}
                  className="rounded-2xl border border-border bg-white p-8"
                >

                  {/* CATEGORY ICON */}

                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <CategoryIcon size={27} strokeWidth={1.8} />
                  </div>

                  {/* CATEGORY TITLE */}

                  <h3 className="mb-4 text-xl font-semibold text-foreground">
                    {category.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p className="mb-8 text-sm leading-relaxed text-text-secondary">
                    {category.description}
                  </p>

                  {/* SKILLS */}

                  <div className="flex flex-wrap gap-3">

                    {category.skills.map((skill) => {
                      const SkillIcon = skill.icon;

                      return (
                        <div
                          key={skill.name}
                          className="inline-flex items-center gap-2 rounded-lg border border-border bg-background-secondary px-4 py-3"
                        >

                          <SkillIcon
                            size={17}
                            className="text-primary"
                          />

                          <span className="text-sm font-medium text-foreground">
                            {skill.name}
                          </span>

                        </div>
                      );
                    })}

                  </div>

                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* CONTINUOUS DEVELOPMENT */}

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="flex max-w-3xl items-start gap-5">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
              <BookOpen size={27} strokeWidth={1.8} />
            </div>

            <div>

              <h2 className="mb-5 text-3xl font-semibold text-foreground">
                Continuous Professional Development
              </h2>

              <p className="mb-5 text-lg leading-relaxed text-text-secondary">
                I am committed to developing my practical
                capabilities and expanding my knowledge
                of business operations, process improvement
                and analytical reporting.
              </p>

              <p className="text-base leading-relaxed text-text-secondary">
                As I complete additional projects and
                professional training, this portfolio
                will be updated to reflect the tools,
                methods and skills I have demonstrated.
              </p>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}