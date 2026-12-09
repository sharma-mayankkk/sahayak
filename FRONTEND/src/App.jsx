import { Routes, Route, Link } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";

import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import Schemes from "./pages/Schemes";
import SchemeDetails from "./pages/SchemeDetails";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/schemes/:id" element={<SchemeDetails />} />
        <Route
          path="*"
          element={
            <main className="page-shell flex min-h-[65vh] items-center justify-center px-6 text-center">
              <div>
                <p className="editorial-kicker justify-center">Page not found</p>
                <h1 className="mt-5 text-[56px] leading-none text-primary">404</h1>
                <p className="mt-4 text-sm text-text-secondary">This page seems to be missing from the story.</p>
                <Link to="/" className="btn-primary mt-7">Return home</Link>
              </div>
            </main>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;  