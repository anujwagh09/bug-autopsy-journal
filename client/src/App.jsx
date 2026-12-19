import { NavLink, Route, Routes } from "react-router-dom";
import BugsPage from "./pages/BugsPage.jsx";
import BugFormPage from "./pages/BugFormPage.jsx";
import StatsPage from "./pages/StatsPage.jsx";

function Navigation() {
  return (
    <header className="topbar">
      <nav className="nav container" aria-label="Main navigation">
        <NavLink className="brand" to="/">Bug Autopsy Journal</NavLink>
        <div className="nav-links">
          <NavLink to="/">Bugs</NavLink>
          <NavLink to="/bugs/new">Add bug</NavLink>
          <NavLink to="/stats">Stats</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default function App() {
  return (
    <>
      <Navigation />
      <main className="container main-content">
        <Routes>
          <Route path="/" element={<BugsPage />} />
          <Route path="/bugs/new" element={<BugFormPage />} />
          <Route path="/bugs/:id/edit" element={<BugFormPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="*" element={<p className="notice">Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
