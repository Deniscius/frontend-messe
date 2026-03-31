export default function DashboardPage() {
  return (
    <div>
      <h2 className="fw-bold mb-4">Tableau de bord</h2>

      <div className="row g-3">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 dashboard-card">
            <div className="card-body">
              <h6 className="text-muted">Total demandes</h6>
              <h3 className="fw-bold">0</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 dashboard-card">
            <div className="card-body">
              <h6 className="text-muted">Demandes en attente</h6>
              <h3 className="fw-bold">0</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 dashboard-card">
            <div className="card-body">
              <h6 className="text-muted">Montant total</h6>
              <h3 className="fw-bold">0 FCFA</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}