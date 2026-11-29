import { createAppTranslator } from "@/i18n/translator";
import { questionMessages } from "@/features/question/messages";
import QuestionCard from "@/features/question/ui/QuestionCard";
import { fetchAnsweredQuestions } from "@/features/question/api/question.api";
import { getAppLocale } from "@/shared/lib/i18n";
import type { Metadata } from "next";
import PageShell from "@/shared/layout/PageShell";
import PageHeader from "@/shared/layout/PageHeader";
import AppBreadcrumb from "@/shared/layout/AppBreadcrumb";
import EmptyState from "@/shared/layout/EmptyState";
import Pagination from "@/shared/layout/Pagination";
import ArchiveResultsHeader from "@/shared/layout/archive/ArchiveResultsHeader";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getAppLocale();
  return { title: createAppTranslator(locale, questionMessages)("pageTitle") };
}

export default async function QuestionListPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const locale = await getAppLocale();
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;
  const pageSize = 9;

  const response = await fetchAnsweredQuestions({
    locale,
    pagination: {
      page: currentPage,
      pageSize,
    },
    sort: "publishedAt:desc",
    populate: "*",
  });

  const questions = Array.isArray(response.data) ? response.data : [];
  const meta = response.meta?.pagination;
  const totalQuestions = meta?.total ?? questions.length;

  return (
    <PageShell className="pb-16 md:pb-20">
      <AppBreadcrumb
        locale={locale}
        items={[
          {
            label:
              createAppTranslator(locale)("buddhistQuestions"),
          },
        ]}
      />
      <PageHeader title={createAppTranslator(locale)("buddhistQuestions")} />

      <section>
        <div className="mb-5">
          <ArchiveResultsHeader
            title={
              createAppTranslator(locale, questionMessages)("answeredQuestions")
            }
            total={totalQuestions}
            countLabel={
              createAppTranslator(locale, questionMessages)("questionCount", { count: totalQuestions })
            }
          />
        </div>

        {questions.length === 0 ? (
          <EmptyState
            message={
              createAppTranslator(locale, questionMessages)("noAnsweredQuestionsYet")
            }
          />
        ) : (
          <>
            <div className="hidden grid-cols-[6.5rem_minmax(0,1fr)_7.5rem_7rem_1.25rem] gap-3 border-b border-border/80 pb-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground md:grid">
              <span>{createAppTranslator(locale, questionMessages)("date")}</span>
              <span>{createAppTranslator(locale, questionMessages)("question")}</span>
              <span>{createAppTranslator(locale, questionMessages)("askedBy")}</span>
              <span>{createAppTranslator(locale, questionMessages)("answer")}</span>
              <span />
            </div>

            <div>
              {questions.map((item) => (
                <QuestionCard
                  key={item.id}
                  question={item}
                  locale={locale}
                  variant="archive"
                />
              ))}
            </div>
          </>
        )}

        {meta ? (
          <Pagination
            currentPage={currentPage}
            pageCount={meta.pageCount}
            locale={locale}
            className="mt-10 border-t border-border/80 pt-6"
          />
        ) : null}
      </section>
    </PageShell>
  );
}
