import React from "react";
import { heatLevel } from "../lib/logic";
import {
  dates,
  dayOfMonth,
  longDate,
  teamOnDay,
  weekdayIndex,
} from "../lib/metrics";

const commits = dates.map((_, i) => teamOnDay("Commits", i));
const max = Math.max(0, ...commits);
const offset = dates.length ? weekdayIndex(dates[0]) : 0;
const weeks = Array.from(
  { length: Math.ceil((offset + dates.length) / 7) },
  (_, week) => Array.from({ length: 7 }, (_, day) => week * 7 + day - offset)
);

/** A calendar cut to the dates in the data. */
const CommitPatternsHeatmap: React.FC = () => (
  <>
    <table className="-mx-0.5 w-[calc(100%+0.25rem)] table-fixed border-separate border-spacing-0.5">
      <thead>
        <tr className="text-xs text-ink-2">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <th key={day} scope="col" className="pb-1 text-left font-normal">
              {day}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {weeks.map((week) => (
          <tr key={week[0]}>
            {week.map((i) => {
              const inRange = i >= 0 && i < dates.length;
              const level = inRange ? heatLevel(commits[i], max) : 0;
              return (
                <td
                  key={i}
                  className={`h-16 rounded xl:h-28 p-1.5 align-top ${
                    level ? `heat-${level}` : inRange ? "bg-sunken text-ink-2" : ""
                  }`}
                >
                  {inRange && (
                    <>
                      <span className="block text-xs" aria-hidden="true">
                        {dayOfMonth(dates[i])}
                      </span>
                      <span className="sr-only">{longDate(dates[i])}: </span>
                      <span className="block text-lg font-medium tabular-nums">
                        {commits[i]}
                      </span>
                      <span className="sr-only"> commits</span>
                    </>
                  )}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
    {max > 0 && (
      <p className="mt-3 text-sm text-ink-2">
        Busiest day: {longDate(dates[commits.indexOf(max)])}, {max} commits
      </p>
    )}
  </>
);

export default CommitPatternsHeatmap;
