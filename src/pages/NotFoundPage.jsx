import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="mx-auto min-h-[calc(100vh-8rem)] max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="rounded-[32px] border border-[#111827]/20 bg-[#f9fafb] p-10 shadow-[0_24px_70px_rgba(17,24,39,0.08)]">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#6b7280]">
              404 / Not found
            </p>

            <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-[#111827] sm:text-5xl">
              Oops — possession lost.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-[#374151]">
              The page you’re looking for might have been moved, deleted, or
              never existed—like a turnover in transition. Head back to the
              latest NBA coverage or return to the homepage.
            </p>
          </div>

          <div className="rounded-[28px] border border-[#111827]/20 bg-white p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-[#6b7280]">
              Next play
            </p>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/"
                className="inline-flex min-w-[10rem] items-center justify-center rounded-full border border-[#111827] bg-[#111827] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-white transition hover:bg-[#1f2937]"
              >
                Go home
              </Link>

              <Link
                to="/articles"
                className="inline-flex min-w-[10rem] items-center justify-center rounded-full border border-[#111827] bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#111827] transition hover:bg-[#f3f4f6]"
              >
                View articles
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NotFoundPage;