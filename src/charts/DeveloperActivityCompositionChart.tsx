import React from "react";
import { activities, byTotal, describe, teamTotal, title } from "../lib/metrics";

const shown = activities.filter((a) => teamTotal(a.key) > 0);

/** One stacked bar per person, scaled to the busiest person. */
const DeveloperActivityCompositionChart: React.FC = () => {
  const max = Math.max(1, ...byTotal.map((p) => p.total));
  return (
    <>
      <ul className="mb-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-2">
        {shown.map((a) => (
          <li key={a.key} className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm" style={{ background: a.color }} />
            {title(a)}
          </li>
        ))}
      </ul>
      <ul className="space-y-4">
        {byTotal.map((p) => (
          <li key={p.email}>
            <div className="flex justify-between gap-4">
              <span title={p.email}>{p.name}</span>
              <span className="tabular-nums text-ink-2">{p.total}</span>
            </div>
            <div
              role="img"
              aria-label={`${p.name}: ${describe(p.totals)}`}
              className="mt-1.5 flex h-6 gap-0.5"
              style={{ width: `${(p.total / max) * 100}%` }}
            >
              {shown
                .filter((a) => p.totals[a.key])
                .map((a) => (
                  <span
                    key={a.key}
                    title={`${title(a)}: ${p.totals[a.key]}`}
                    className="grid min-w-0 basis-0 place-items-center text-xs font-medium tabular-nums last:rounded-r"
                    style={{
                      flexGrow: p.totals[a.key],
                      background: a.color,
                      color: a.onColor,
                    }}
                  >
                    {/* Narrow segments would clip their figure; the title carries it. */}
                    {p.totals[a.key] / max > 0.06 && p.totals[a.key]}
                  </span>
                ))}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default DeveloperActivityCompositionChart;
