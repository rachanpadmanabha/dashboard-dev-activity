import React from "react";
import { LuChevronDown } from "react-icons/lu";

const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = (
  props
) => (
  <span className="relative block">
    <select {...props} className="field appearance-none truncate pr-9" />
    <LuChevronDown
      aria-hidden="true"
      className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-2"
    />
  </span>
);

export default Select;
