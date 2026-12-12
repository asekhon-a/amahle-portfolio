import type { Metadata } from "next";
import {
  GraduationCap,
  BriefcaseBusiness,
  Target,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Amahle Asiphile Nzama's academic background, practical Management Services experience and professional interests.",
};

const practicalExperience = [
  "Farm layout and operational analysis",
  "Waste and decomposing material management",
  "Time-study activities",
  "Operational layout and time management improvement",
];

const careerInterests = [
  "Operations Management",
  "Business Process Analysis",
  "Quality Assurance",
  "Project Administration",
  "Supply Chain and Inventory Management",
  "Data Analysis and Reporting",
];

export default function AboutPage() {
  return (
    <div className="bg-background">

      {/* PAGE INTRODUCTION */}

      <section className="border-b border-border py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            Get to Know Me
          </p>

          <h1 className="mb-8 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            About Me
          </h1>

          <div className="max-w-3xl space-y-6 text-lg leading-relaxed text-text-secondary">

            <p>
              I am Amahle Asiphile Nzama, a Management Services
              graduate from the University of Johannesburg,
              where I completed my studies in 2026.
            </p>

            <p>
              My academic background introduced me to the importance
              of understanding organisational operations, analysing
              business processes and identifying opportunities
              for continuous improvement.
            </p>

            <p>
              Through university practical activities, I gained
              exposure to farm layout analysis, waste management,
              time studies and operational improvement.
              These experiences contributed to my interest in
              understanding how organisations can improve
              efficiency and make better operational decisions.
            </p>

          </div>

        </div>
      </section>

      {/* EDUCATION SECTION */}

      <section className="bg-background-secondary py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-12 flex items-center gap-4">
            <GraduationCap
              size={32}
              className="text-primary"
            />

            <h2 className="text-3xl font-semibold text-foreground">
              Education
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {/* UNIVERSITY */}

            <article className="rounded-2xl border border-border bg-white p-8">

              <p className="mb-3 text-sm font-semibold text-primary">
                2023 – 2026
              </p>

              <h3 className="mb-3 text-xl font-semibold text-foreground">
                Diploma in Management Services
              </h3>

              <p className="mb-4 font-medium text-text-secondary">
                University of Johannesburg
              </p>

              <p className="text-sm leading-relaxed text-text-secondary">
                Academic studies in Management Services,
                with practical exposure to operational analysis,
                time studies and improvement opportunities.
              </p>

            </article>

            {/* SECONDARY EDUCATION */}

            <article className="rounded-2xl border border-border bg-white p-8">

              <p className="mb-3 text-sm font-semibold text-primary">
                2018 – 2022
              </p>

              <h3 className="mb-3 text-xl font-semibold text-foreground">
                National Senior Certificate
              </h3>

              <p className="mb-4 font-medium text-text-secondary">
                Tshutshutshu Secondary School
              </p>

              <p className="text-sm leading-relaxed text-text-secondary">
                Completed secondary school education in 2022.
              </p>

            </article>

          </div>

        </div>
      </section>

      {/* PRACTICAL EXPERIENCE */}

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-8 flex items-center gap-4">
            <BriefcaseBusiness
              size={32}
              className="text-primary"
            />

            <h2 className="text-3xl font-semibold text-foreground">
              University Practical Exposure
            </h2>
          </div>

          <p className="mb-10 max-w-3xl text-lg leading-relaxed text-text-secondary">
            During my Management Services studies at the
            University of Johannesburg, I participated in
            practical activities involving the examination
            of operational environments and processes.
          </p>

          <div className="grid gap-4 md:grid-cols-2">

            {practicalExperience.map((experience) => (
              <div
                key={experience}
                className="rounded-xl border border-border bg-background-secondary p-6"
              >
                <p className="font-medium text-foreground">
                  {experience}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CAREER INTERESTS */}

      <section className="bg-background-secondary py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-8 flex items-center gap-4">
            <Target
              size={32}
              className="text-primary"
            />

            <h2 className="text-3xl font-semibold text-foreground">
              Career Interests
            </h2>
          </div>

          <p className="mb-10 max-w-3xl text-lg leading-relaxed text-text-secondary">
            I am interested in graduate programmes,
            internships and entry-level opportunities
            where I can apply my academic knowledge,
            strengthen my analytical capabilities
            and contribute to organisational improvement.
          </p>

          <div className="flex max-w-4xl flex-wrap gap-3">

            {careerInterests.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-border bg-white px-5 py-3 text-sm font-medium text-foreground"
              >
                {interest}
              </span>
            ))}

          </div>

        </div>
      </section>

      {/* PROFESSIONAL DEVELOPMENT */}

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-6 flex items-center gap-4">
            <BookOpen
              size={32}
              className="text-primary"
            />

            <h2 className="text-3xl font-semibold text-foreground">
              Professional Development
            </h2>
          </div>

          <p className="max-w-3xl text-lg leading-relaxed text-text-secondary">
            I am committed to continuing my professional
            development through practical projects,
            independent learning and opportunities
            to apply Management Services principles
            to real-world business challenges.
          </p>

        </div>
      </section>

    </div>
  );
}