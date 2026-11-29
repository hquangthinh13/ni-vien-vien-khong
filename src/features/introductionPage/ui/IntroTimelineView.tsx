import type { IntroductionPageAttributes } from "../model/introductionPage.types";
import { formatTimeShort, parseTimeToDecimal } from "@/shared/lib/utils";

export default function IntroTimelineView({
  data,
}: {
  data: IntroductionPageAttributes;
}) {
  if (!data.useTemplate || !data.activities?.length) return null;

  const activities = [...data.activities].sort(
    (a, b) => parseTimeToDecimal(a.startTime) - parseTimeToDecimal(b.startTime),
  );

  return (
    <ol
      role="list"
      className="relative mx-auto flex w-full max-w-3xl flex-col gap-6 font-mono before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-px before:-translate-x-1/2 before:bg-border md:before:left-1/2"
    >
      {activities.map((activity) => {
        const start = formatTimeShort(activity.startTime);
        const end = formatTimeShort(activity.endTime);

        return (
          <li
            key={activity.id}
            className="group relative min-w-0 pl-5 before:absolute before:top-1.5 before:left-0 before:size-2 before:-translate-x-1/2 before:rounded-full before:bg-primary/70 hover:before:bg-primary motion-safe:before:transition-[scale,background-color] motion-safe:hover:before:scale-150 md:w-1/2 md:even:ml-auto md:even:pl-8 md:odd:pr-8 md:odd:pl-0 md:odd:text-right md:odd:before:left-full"
          >
            <p className="flex flex-wrap gap-x-1.5 text-sm font-semibold tabular-nums text-primary/80 group-hover:text-primary motion-safe:transition-colors md:group-odd:justify-end">
              {start && <time dateTime={start}>{start}</time>}
              {start && end && <span>–</span>}
              {end && <time dateTime={end}>{end}</time>}
            </p>
            <p className="mt-1 wrap-break-word text-base font-semibold text-foreground/80 group-hover:text-foreground motion-safe:transition-colors">
              {activity.itemName}
            </p>
            {activity.itemNote && (
              <p className="mt-1 whitespace-pre-line wrap-break-word text-sm leading-relaxed text-muted-foreground">
                {activity.itemNote}
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
