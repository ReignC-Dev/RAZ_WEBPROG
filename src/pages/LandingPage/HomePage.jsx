import Button from "../../components/Button";

const metrics = [
  {
    value: "82",
    label: "Season games covered",
    note: "Full coverage from opening night to the Finals.",
  },
  {
    value: "30",
    label: "NBA teams tracked",
    note: "League-wide updates, rosters, and performance insights.",
  },
  {
    value: "200+",
    label: "Articles published",
    note: "Game recaps, predictions, and deep analysis.",
  },
  {
    value: "15",
    label: "Key topics",
    note: "Trades, MVP race, rookies, playoffs, and more.",
  },
];

const services = [
  {
    title: "Game analysis & recaps",
    description:
      "We break down every game with key moments, turning points, and player impact so readers quickly understand what happened and why it matters.",
  },
  {
    title: "Player stories & profiles",
    description:
      "From superstars to rising rookies, we highlight player journeys, stats, and defining performances across the season.",
  },
  {
    title: "NBA news & insights",
    description:
      "Trade rumors, rankings, and expert opinions are organized in a clean, readable format that feels curated—not overwhelming.",
  },
];

const principles = [
  "Content decisions start with the key moments fans care about most.",
  "Clean layouts and strong hierarchy make fast-paced sports content easy to read.",
  "Reusable structures allow daily updates without sacrificing quality or consistency.",
];

const HomePage = () => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">

      {/* HERO */}
      <section className="grid gap-8 rounded-[34px] border border-[#181716] bg-[#f5f7fb]/90 p-6 shadow-[0_24px_70px_rgba(24,23,22,0.08)] lg:grid-cols-[1.05fr_0.95fr] lg:p-8">
        <div className="flex flex-col justify-between gap-6">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#6b7280]">
              Home / ClutchPlay Studio
            </p>

            <h1 className="max-w-2xl text-4xl font-semibold leading-none tracking-[-0.05em] text-[#111827] sm:text-5xl lg:text-6xl">
              NBA coverage built for every clutch moment.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#374151] sm:text-lg">
              ClutchPlay Daily delivers fast, focused, and insight-driven NBA
              content. From game breakdowns and player performances to trade
              updates and clutch-time highlights, everything is designed to be
              clear, exciting, and easy to explore.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button to="/about" variant="primary">
              Meet the Team
            </Button>
            <Button to="/articles">Browse Articles</Button>
          </div>

          <div className="rounded-[28px] border border-[#181716]/15 bg-[#eef2ff] p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6b7280]">
              Why this works
            </p>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#374151]">
              The homepage introduces a clear NBA-focused brand, highlights key
              content areas, and guides users into articles without relying on
              placeholder text.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <img
            src="/court.jpg"
            alt="Basketball court"
            className="w-full rounded-[30px] border border-[#181716] bg-[#e5e7eb] object-cover"
          />
        </div>
      </section>

      {/* METRICS */}
      <section className="rounded-[34px] border border-[#181716] bg-[#f9fafb]/80 p-6 lg:p-8">
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#6b7280]">
              Game Metrics
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-[#111827]">
              A system that scales across stats, stories, and season coverage
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[#374151]">
            These cards show how consistent design can present stats, insights,
            and structured data clearly across all NBA content.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="rounded-[28px] border border-[#181716]/15 bg-white/70 p-5"
            >
              <p className="text-3xl font-semibold tracking-[-0.05em] text-[#111827]">
                {metric.value}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-[#111827]">
                {metric.label}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#374151]">
                {metric.note}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[34px] border border-[#181716] bg-[#f9fafb]/80 p-6 lg:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#6b7280]">
            What We Cover
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-[#111827]">
            Core building blocks of ClutchPlay Daily
          </h2>

          <div className="mt-6 grid gap-4">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-[28px] border border-[#181716]/15 bg-white/70 p-5"
              >
                <h3 className="text-xl font-semibold text-[#111827]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#374151]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* SIDEBAR (KEEP DARK LIKE ABOUT PAGE TIMELINE) */}
        <aside className="rounded-[34px] border border-[#181716] bg-[#111827] p-6 text-white lg:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#9ca3af]">
            Content Principles
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white">
            A sports homepage should guide, not just decorate.
          </h2>

          <div className="mt-6 space-y-4">
            {principles.map((principle) => (
              <div
                key={principle}
                className="rounded-[24px] border border-white/10 bg-white/5 p-4"
              >
                <p className="text-sm leading-6 text-gray-300">
                  {principle}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </div>
  );
};

export default HomePage;