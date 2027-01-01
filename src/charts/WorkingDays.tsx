import React, { useRef, useState } from "react";
import { LuAlertTriangle } from "react-icons/lu";
import { heatLevel } from "../lib/logic";
import {
  dates,
  dayOfMonth,
  describe,
  isWeekend,
  longDate,
  people,
  shortDate,
  weekday,
} from "../lib/metrics";

const max = Math.max(0, ...people.flatMap((p) => p.days.map((d) => d.total)));

const longest = people
  .slice()
  .sort((a, b) => b.run.length - a.run.length)[0];
const spansWeekend =
  longest &&
  dates
    .slice(longest.run.start, longest.run.start + longest.run.length)
    .some(isWeekend);

/**
 * Who worked on which day. Consecutive active days join into one strip, so a
 * stretch without a break shows as an unbroken bar.
 * ponytail: every day gets a column, which holds for about three weeks. Page by
 * fortnight if the data grows.
 */
const WorkingDays: React.FC = () => {
  const grid = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<[number, number] | null>(null);
  // One tab stop for the grid; arrow keys move within it.
  const [tabStop, setTabStop] = useState<[number, number]>([0, 0]);

  const onKeyDown = (e: React.KeyboardEvent, row: number, col: number) => {
    const last = dates.length - 1;
    const next = (
      {
        ArrowRight: [row, Math.min(last, col + 1)],
        ArrowLeft: [row, Math.max(0, col - 1)],
        ArrowDown: [Math.min(people.length - 1, row + 1), col],
        ArrowUp: [Math.max(0, row - 1), col],
        Home: [row, 0],
        End: [row, last],
      } as Record<string, [number, number]>
    )[e.key];
    if (!next) return;
    e.preventDefault();
    grid.current
      ?.querySelector<HTMLElement>(`[data-cell="${next[0]}-${next[1]}"]`)
      ?.focus();
  };

  const day = current && people[current[0]].days[current[1]];

  return (
    <>
      {/* Two lines are reserved on phones so the grid stays put. */}
      <p className="mb-4 min-h-11 text-ink-2 sm:min-h-0">
        {current && day ? (
          <>
            <span className="font-medium text-ink">
              {people[current[0]].name}, {shortDate(day.date)}:
            </span>{" "}
            {describe(day.counts) || "no activity"}
          </>
        ) : longest && longest.run.length > 1 ? (
          <>
            <span className="font-medium text-ink">
              {longest.name} worked {longest.run.length} days in a row
            </span>
            {spansWeekend && ", weekend included"}
          </>
        ) : null}
      </p>

      <div
        ref={grid}
        role="grid"
        aria-label="Activity by person and day"
        style={{ "--days": dates.length } as React.CSSProperties}
        onPointerLeave={() => setCurrent(null)}
      >
        <div role="row" className="work-row text-xs text-ink-2">
          <span role="columnheader" className="work-name self-end pb-1.5 max-md:sr-only">
            Person
          </span>
          {dates.map((date) => (
            <span
              key={date}
              role="columnheader"
              className={`pb-1.5 pt-1.5 text-center tabular-nums ${
                isWeekend(date) ? "bg-sunken" : ""
              }`}
            >
              <span className="sr-only">{longDate(date)}</span>
              <span className="block" aria-hidden="true">
                <span className="lg:hidden">{weekday(date)[0]}</span>
                <span className="max-lg:hidden">{weekday(date)}</span>
              </span>
              <span className="block" aria-hidden="true">
                {dayOfMonth(date)}
              </span>
            </span>
          ))}
          <span
            role="columnheader"
            className="work-summary self-end pb-1.5 text-right max-md:sr-only"
          >
            Active days
          </span>
        </div>

        {people.map((person, row) => (
          <div
            key={person.email}
            role="row"
            className="work-row border-t border-line"
          >
            <span
              role="rowheader"
              title={person.email}
              className="work-name self-center font-medium max-md:pt-3"
            >
              {person.name}
            </span>
            {person.days.map((d, col) => {
              const level = heatLevel(d.total, max);
              const starts = !person.days[col - 1]?.total;
              const ends = !person.days[col + 1]?.total;
              return (
                <span
                  key={d.date}
                  role="gridcell"
                  data-cell={`${row}-${col}`}
                  data-current={current?.[0] === row && current[1] === col}
                  tabIndex={tabStop[0] === row && tabStop[1] === col ? 0 : -1}
                  aria-label={`${person.name}, ${longDate(d.date)}: ${
                    d.total ? `${d.total} in total, ${describe(d.counts)}` : "no activity"
                  }`}
                  onPointerEnter={() => setCurrent([row, col])}
                  onFocus={() => {
                    setCurrent([row, col]);
                    setTabStop([row, col]);
                  }}
                  onBlur={() => setCurrent(null)}
                  onKeyDown={(e) => onKeyDown(e, row, col)}
                  className={`work-cell block cursor-default py-2 ${
                    isWeekend(d.date) ? "bg-sunken" : ""
                  }`}
                >
                  <span
                    className={`work-mark grid h-9 place-items-center text-xs font-medium tabular-nums lg:text-sm ${
                      level ? `heat-${level}` : ""
                    } ${starts ? "rounded-l" : ""} ${ends ? "rounded-r" : ""}`}
                  >
                    {d.total || (
                      <span className="h-px w-2 bg-control" aria-hidden="true" />
                    )}
                  </span>
                </span>
              );
            })}
            <span
              role="gridcell"
              className="work-summary flex items-center justify-end gap-2 max-md:pt-3"
            >
              {person.burnout && (
                <span className="flex items-center gap-1 text-sm font-medium text-danger">
                  <LuAlertTriangle aria-hidden="true" className="size-4" />
                  Burnout risk
                </span>
              )}
              <span className="w-5 text-right font-medium tabular-nums">
                {person.activeDays}
              </span>
              <span className="text-sm text-ink-2 md:sr-only">days</span>
            </span>
          </div>
        ))}
      </div>
    </>
  );
};

export default WorkingDays;
