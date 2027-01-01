import React, { useEffect, useRef, useState } from "react";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Sidebar, { pages } from "./components/Sidebar";
import { CURRENT_USER_ID, initialUsers } from "./lib/users";
import Overview from "./pages/Overview";
import Activity from "./pages/Activity";
import Settings from "./pages/Settings";
import Users from "./pages/Users";
import NotFound from "./pages/NotFound";

const Shell: React.FC = () => {
  const { pathname, hash } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);
  // Held here so edits survive moving between pages.
  const [users, setUsers] = useState(initialUsers);
  const currentUser =
    users.find((user) => user.id === CURRENT_USER_ID) ?? initialUsers[0];

  useEffect(() => {
    const page = pages.find((p) => p.to === pathname);
    document.title = `${
      page?.label ?? (pathname === "/" ? "Overview" : "Page not found")
    } | Developer Activity Dashboard`;

    // "/" only redirects, so it doesn't count as leaving a page.
    if (previousPath.current !== pathname && previousPath.current !== "/") {
      main.current?.focus({ preventScroll: true });
      if (!hash) window.scrollTo(0, 0);
    }
    previousPath.current = pathname;
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash]);

  return (
    <div className="min-h-dvh md:flex">
      <a
        href="#main"
        className="btn btn-primary fixed left-3 top-3 z-50 -translate-y-20 focus:translate-y-0"
        onClick={(e) => {
          e.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to content
      </a>
      <Sidebar user={currentUser} />
      <main
        id="main"
        ref={main}
        tabIndex={-1}
        className="min-w-0 flex-1 pb-[calc(3.75rem+env(safe-area-inset-bottom))] md:pb-0"
      >
        <div className="mx-auto max-w-[1920px] bg-surface 3xl:min-h-dvh 3xl:border-x 3xl:border-line">
          <Routes>
            <Route path="/" element={<Navigate to="/overview" replace />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/activity" element={<Activity />} />
            <Route
              path="/users"
              element={<Users users={users} setUsers={setUsers} />}
            />
            <Route
              path="/settings"
              element={<Settings user={currentUser} setUsers={setUsers} />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => (
  <Router>
    <Shell />
  </Router>
);

export default App;
