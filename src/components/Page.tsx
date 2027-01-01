import React, { Component, ReactNode, Suspense, useId } from "react";

/** Page title row, with the period or the page's main action on the right. */
export const PageHeader: React.FC<{ title: string; children?: ReactNode }> = ({
  title,
  children,
}) => (
  <header className="flex min-h-[4.75rem] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-4 md:px-8">
    <h1 className="text-2xl font-semibold tracking-[-0.01em]">{title}</h1>
    {children}
  </header>
);

/** A ruled region of the sheet. Rows of panels share hairlines, not cards. */
export const Panel: React.FC<{
  title: string;
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}> = ({ title, aside, className = "", children }) => {
  const id = useId();
  return (
    <section
      aria-labelledby={id}
      className={`min-w-0 border-t border-line px-4 py-5 md:px-8 md:py-6 ${className}`}
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id={id} className="text-lg font-semibold">
          {title}
        </h2>
        {aside && <p className="text-sm text-ink-2">{aside}</p>}
      </div>
      {children}
    </section>
  );
};

class ChartBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="grid h-full place-content-center gap-3 text-center">
        <p className="text-ink-2">This chart didn&rsquo;t load.</p>
        <button className="btn btn-quiet" onClick={() => location.reload()}>
          Reload page
        </button>
      </div>
    );
  }
}

/** Fixed-height slot for a lazy chart, so nothing moves when it arrives. */
export const ChartFrame: React.FC<{
  className: string;
  children: ReactNode;
}> = ({ className, children }) => (
  <div className={`relative ${className}`}>
    <ChartBoundary>
      <Suspense
        fallback={
          <div
            role="status"
            aria-label="Loading chart"
            className="h-full rounded bg-sunken"
          />
        }
      >
        {children}
      </Suspense>
    </ChartBoundary>
  </div>
);
