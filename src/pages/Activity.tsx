import React from "react";
import ActivityDistribution from "../charts/ActivityDistributionPieChart";
import CodeReviews from "../charts/CodeReviewDistributionChart";
import CommitPatterns from "../charts/CommitPatternsHeatmap";
import Composition from "../charts/DeveloperActivityCompositionChart";
import IncidentsResolved from "../charts/IncidentResponseTimeChart";
import { lazyChart } from "../charts/lazyChart";
import PREfficiency from "../charts/PRProcessEfficiencyGaugeChart";
import { ChartFrame, PageHeader, Panel } from "../components/Page";
import TopPerformerCard from "../components/TopPerformerCard";
import {
  activities,
  dates,
  period,
  plural,
  shortDate,
  teamOnDay,
  teamTotal,
  title,
  undated,
} from "../lib/metrics";

const TeamActivityOverTime = lazyChart(
  () => import("../charts/TeamActivityOverTimeChart")
);

const stats = ["Commits", "PR Open", "PR Merged", "Incidents Resolved"]
  .map((key) => activities.find((a) => a.key === key))
  .filter((a) => a !== undefined);

const dated = activities.filter((a) =>
  dates.some((_, i) => teamOnDay(a.key, i) > 0)
);

const ActivityPage: React.FC = () => (
  <>
    <PageHeader title="Activity">
      <p className="text-ink-2">{period}</p>
    </PageHeader>

    <dl className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5">
      {stats.map((a, i) => (
        <div
          key={a.key}
          className={`border-t border-line px-4 py-4 md:px-8 ${
            i % 2 ? "border-l" : ""
          } ${i ? "md:border-l" : ""}`}
        >
          <dt className="text-sm text-ink-2">{title(a)}</dt>
          <dd className="mt-1 text-2xl font-medium">{teamTotal(a.key)}</dd>
        </div>
      ))}
      <TopPerformerCard />
    </dl>

    <div className="grid xl:grid-cols-3">
      <Panel title="Team activity over time" className="xl:col-span-2">
        <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-2">
          {dated.map((a) => (
            <li key={a.key} className="flex items-center gap-1.5">
              <span
                className="size-2.5 rounded-sm"
                style={{ background: a.color }}
              />
              {title(a)}
            </li>
          ))}
        </ul>
        <ChartFrame className="h-64">
          <TeamActivityOverTime />
        </ChartFrame>
        {undated.length > 0 && (
          <p className="mt-3 text-sm text-ink-2">
            Not shown, because the source gives them no date:{" "}
            {undated.map((u) => plural(u.count, u.activity)).join(", ")}
          </p>
        )}
        <details className="mt-3">
          <summary className="link w-fit cursor-pointer py-1 text-sm">
            Show as table
          </summary>
          <div
            role="region"
            aria-label="Team activity by day"
            tabIndex={0}
            className="mt-2 overflow-x-auto"
          >
            <table className="w-full whitespace-nowrap text-sm">
              <thead>
                <tr className="text-ink-2 [&>th]:py-1.5 [&>th]:font-normal">
                  <th scope="col" className="text-left">
                    Day
                  </th>
                  {dated.map((a) => (
                    <th key={a.key} scope="col" className="pl-4 text-right">
                      {title(a)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dates.map((date, i) => (
                  <tr key={date} className="border-t border-line">
                    <th scope="row" className="py-1.5 text-left font-normal">
                      {shortDate(date)}
                    </th>
                    {dated.map((a) => (
                      <td key={a.key} className="pl-4 text-right tabular-nums">
                        {teamOnDay(a.key, i)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </Panel>
      <Panel title="Commit patterns" className="xl:border-l">
        <CommitPatterns />
      </Panel>
    </div>

    <div className="grid xl:grid-cols-3">
      <Panel title="Activity by developer" className="xl:col-span-2">
        <Composition />
      </Panel>
      <Panel title="Activity distribution" className="xl:border-l">
        <ActivityDistribution />
      </Panel>
    </div>

    <div className="grid border-b border-line md:grid-cols-3">
      <Panel title="Code reviews">
        <CodeReviews />
      </Panel>
      <Panel title="Incidents resolved" className="md:border-l">
        <IncidentsResolved />
      </Panel>
      <Panel title="PR process efficiency" className="md:border-l">
        <PREfficiency />
      </Panel>
    </div>
  </>
);

export default ActivityPage;
