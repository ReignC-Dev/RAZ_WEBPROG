import Button from "../../components/Button.jsx";
import ArticleList from "../../components/ArticleList.jsx";
import articles from "../../assets/article-content.js";

const ArticleListPage = () => {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-[30px] border border-[#111827]/20 bg-[#f9fafb] shadow-[0_24px_60px_rgba(17,24,39,0.08)]">
        <div className="border-b border-[#111827]/10 px-6 py-8 sm:px-8 lg:px-10">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6b7280]">
            Articles
          </p>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-bold tracking-[-0.04em] text-[#111827] sm:text-4xl">
                NBA stories, analysis, and clutch moments
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#374151] sm:text-base">
                A clean grid of NBA articles featuring game recaps, player
                breakdowns, trade updates, and deep-dive analysis from around
                the league.
              </p>
            </div>

            <div>
              <Button to="/" variant="secondary">
                Back Home
              </Button>
            </div>
          </div>
        </div>

        <div className="px-6 py-8 sm:px-8 lg:px-10">
          <div className="mb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6b7280]">
              Featured Articles
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#111827]">
              Latest NBA coverage
            </h2>
          </div>

          <ArticleList articles={articles} />
        </div>
      </section>
    </div>
  );
};

export default ArticleListPage;