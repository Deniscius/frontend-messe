import { Link, NavLink, Outlet } from "react-router-dom";

export default function DashboardLayout() {
  return (
    <div className="d-flex dashboard-shell">
      <aside className="sidebar bg-dark text-white p-3">
        <Link to="/dashboard" className="text-white text-decoration-none">
          <h4 className="mb-4 fw-bold">Admin Messe</h4>
        </Link>

        <nav className="nav flex-column gap-2">
          <NavLink
            to="/dashboard"
            end
            className="nav-link text-white custom-nav-link"
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/dashboard/localites"
            className="nav-link text-white custom-nav-link"
          >
            Localités
          </NavLink>

          <NavLink
            to="/dashboard/paroisses"
            className="nav-link text-white custom-nav-link"
          >
            Paroisses
          </NavLink>

          <NavLink
            to="/dashboard/type-demandes"
            className="nav-link text-white custom-nav-link"
          >
            Types de demande
          </NavLink>

          <NavLink
            to="/dashboard/forfaits"
            className="nav-link text-white custom-nav-link"
          >
            Forfaits tarifaires
          </NavLink>

          <NavLink
            to="/dashboard/horaires"
            className="nav-link text-white custom-nav-link"
          >
            Horaires
          </NavLink>
        </nav>
      </aside>

      <div className="flex-grow-1 main-content">
        <header className="bg-white border-bottom px-4 py-3 d-flex justify-content-between align-items-center">
          <strong>Dashboard administration</strong>

          <Link to="/" className="btn btn-outline-secondary btn-sm">
            Retour au site
          </Link>
        </header>

        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
