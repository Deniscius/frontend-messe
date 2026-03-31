import { Link, Outlet } from "react-router-dom";

export default function PublicLayout() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            Messe Online
          </Link>

          <div className="ms-auto">
            <Link to="/dashboard" className="btn btn-light btn-sm">
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      <main className="container py-4">
        <Outlet />
      </main>
    </>
  );
}