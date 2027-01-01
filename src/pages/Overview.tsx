import React from "react";
import { lazyChart } from "../charts/lazyChart";
import WorkingDays from "../charts/WorkingDays";
import { ChartFrame, PageHeader, Panel } from "../components/Page";
import {
  activities,
  byTotal,
  people,
  period,
  teamTotal,
  title,
} from "../lib/metrics";

const UserActivityChart = lazyChart(
  () => import("../charts/UserActivityChart")
);

const Figure: React.FC<{ value: number }> = ({ value }) => (
  <td
    className={`py-2.5 pl-4 text-right md:pl-3 tabular-nums max-md:last:pr-4 ${
      value ? "" : "text-ink-3"
    }`}
  >
    {value}
  </td>
);

const Overview: React.FC = () => (
  <>
    <PageHeader title="Overview">
      <p className="text-ink-2">{period}</p>
    </PageHeader>

    <Panel title="Working days">
      <WorkingDays />
    </Panel>

    <div className="grid border-b border-line xl:grid-cols-3">
      <Panel title="Totals by person" className="xl:col-span-2">
        <div
          role="region"
          aria-label="Totals table"
          tabIndex={0}
          className="-mx-4 overflow-x-auto md:mx-0"
        >
          <table className="w-full whitespace-nowrap">
            <thead>
              <tr className="whitespace-normal text-left align-bottom text-sm text-ink-2 [&>th]:pb-2 [&>th]:font-normal">
                <th
                  scope="col"
                  className="sticky left-0 bg-surface max-md:pl-4"
                >
                  Person
                </th>
                <th scope="col" className="pl-4 text-right">
                  Total
                </th>
                {activities.map((a) => (
                  <th
                    key={a.key}
                    scope="col"
                    className="pl-4 md:pl-3 text-right max-md:last:pr-4"
                  >
                    {title(a)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {byTotal.map((p) => (
                <tr key={p.email} className="border-t border-line">
                  <th
                    scope="row"
                    title={p.email}
                    className="sticky left-0 bg-surface py-2.5 pr-2 text-left font-medium max-md:pl-4"
                  >
                    {p.name}
                  </th>
                  <Figure value={p.total} />
                  {activities.map((a) => (
                    <Figure key={a.key} value={p.totals[a.key] ?? 0} />
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-control font-medium">
                <th
                  scope="row"
                  className="sticky left-0 bg-surface py-2.5 text-left font-medium max-md:pl-4"
                >
                  Team
                </th>
                <Figure value={people.reduce((n, p) => n + p.total, 0)} />
                {activities.map((a) => (
                  <Figure key={a.key} value={teamTotal(a.key)} />
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
      </Panel>

      <Panel
        title="User activity over the week"
        aside="Sample data"
        className="xl:border-l"
      >
        <ChartFrame className="h-56">
          <UserActivityChart />
        </ChartFrame>
      </Panel>
    </div>
  </>
);

export default Overview;
