import React from "react";
import { byTotal } from "../lib/metrics";

const TopPerformerCard: React.FC = () => {
  const top = byTotal[0];
  if (!top) return null;
  return (
    <div className="col-span-2 border-t border-line px-4 py-4 md:col-span-4 md:px-8 xl:col-span-1 xl:border-l">
      <dt className="text-sm text-ink-2">Top performer</dt>
      <dd className="mt-1 flex flex-wrap items-baseline gap-x-2">
        <span className="text-2xl font-medium" title={top.email}>
          {top.name}
        </span>
        <span className="text-sm text-ink-2">{top.total} activities</span>
      </dd>
    </div>
  );
};

export default TopPerformerCard;
