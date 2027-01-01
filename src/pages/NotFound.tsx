import React from "react";
import { Link, useLocation } from "react-router-dom";

const NotFound: React.FC = () => {
  const { pathname } = useLocation();
  return (
    <div className="px-4 py-16 md:px-8 md:py-24">
      <h1 className="text-2xl font-semibold tracking-[-0.01em]">
        Page not found
      </h1>
      <p className="mb-6 mt-2 max-w-prose break-words text-ink-2">
        Nothing lives at {pathname}. The address may have a typo, or the page
        may have moved.
      </p>
      <Link to="/overview" className="btn btn-primary">
        Go to Overview
      </Link>
    </div>
  );
};

export default NotFound;
