import Button from "../../components/Button";

const values = [
  {
    title: "Game-first storytelling",
    description:
      "We start with what matters on the court—key plays, turning points, and player impact—then build analysis that helps fans understand the game deeper.",
  },
  {
    title: "Built for clarity",
    description:
      "Even fast-paced NBA content stays readable through clean hierarchy, spacing, and structured breakdowns.",
  },
  {
    title: "Scalable coverage system",
    description:
      "Our content system is designed to grow with the NBA season—supporting news, stats, recaps, and long-form analysis.",
  },
];

const milestones = [
  {
    year: "2023",
    title: "Foundation built",
    description:
      "ClutchPlay Daily started as a simple idea: turn NBA games into clear, digestible breakdowns for everyday fans.",
  },
  {
    year: "2024",
    title: "Coverage expansion",
    description:
      "We expanded into full game recaps, player profiles, trade analysis, and weekly NBA insights.",
  },
  {
    year: "2025",
    title: "Clutch identity",
    description:
      "The brand evolved into a full NBA content platform focused on fast updates, deep analysis, and clutch moments.",
  },
];

const facts = [
  { label: "Primary focus", value: "NBA news & analysis" },
  { label: "Content style", value: "Fast, clear, insightful" },
  { label: "Coverage type", value: "Games, players, trades" },
  { label: "Design goal", value: "Clarity under pressure" },
];

const AboutPage = () => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
      <section className="grid gap-8 rounded-[34px] border border-[#181716] bg-[#f5f7fb]/90 p-6 shadow-[0_24px_70px_rgba(24,23,22,0.08)] lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
        <div className="flex items-center justify-center">
          <img
            src="/rim.jpg"
            alt="NBA editorial team and coverage concept"
            className="w-full rounded-[30px] border border-[#181716] bg-[#e5e7eb] object-cover"
          />
        </div>

        <div className="flex flex-col justify-between gap-6">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#6b7280]">
              About / ClutchPlay Daily
            </p>
            <h1 className="max-w-2xl text-4xl font-semibold leading-none tracking-[-0.05em] text-[#111827] sm:text-5xl">
              We turn NBA games into clear, clutch-focused stories.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#374151] sm:text-lg">
              ClutchPlay Daily breaks down the NBA with sharp analysis and
              structured storytelling. From game recaps to player performances
              and trade news, everything is designed to be easy to follow while
              still delivering depth.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button to="/" variant="primary">
              Back to Home
            </Button>
            <Button to="/articles">Read Articles</Button>
          </div>

          <div className="rounded-[28px] border border-[#181716]/15 bg-[#eef2ff] p-4">
            <p className="text-sm leading-6 text-[#374151]">
              This section defines the identity of ClutchPlay Daily as a focused
              NBA platform built for clarity, speed, and deeper understanding of
              the game.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-[34px] border border-[#181716] bg-[#f9fafb]/80 p-6 lg:p-8">
        <div className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#6b7280]">
            Core Values
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-[#111827]">
            What defines every ClutchPlay story
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.title}
              className="rounded-[28px] border border-[#181716]/15 bg-white/70 p-5"
            >
              <h3 className="text-xl font-semibold text-[#111827]">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#374151]">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="rounded-[34px] border border-[#181716] bg-[#111827] p-6 text-white lg:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#9ca3af]">
            Timeline
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white">
            How ClutchPlay Daily evolved
          </h2>

          <div className="mt-6 space-y-4">
            {milestones.map((milestone) => (
              <article
                key={milestone.year}
                className="rounded-[26px] border border-white/10 bg-white/5 p-5"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#60a5fa]">
                  {milestone.year}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {milestone.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-300">
                  {milestone.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <aside className="rounded-[34px] border border-[#181716] bg-[#f9fafb]/80 p-6 lg:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#6b7280]">
            Quick Facts
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-[#111827]">
            The platform in one glance
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-[24px] border border-[#181716]/15 bg-white/70 p-4"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6b7280]">
                  {fact.label}
                </p>
                <p className="mt-2 text-base font-semibold text-[#111827]">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </div>
  );
};

export default AboutPage;