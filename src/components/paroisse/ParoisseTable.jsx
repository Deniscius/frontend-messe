export default function ParoisseTable({ paroisses, onEdit, onDelete }) {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Nom</th>
                <th>Adresse</th>
                <th>Localité</th>
                <th>Email</th>
                <th>Téléphone</th>
                <th>Statut</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paroisses.length > 0 ? (
                paroisses.map((item, index) => (
                  <tr key={item.publicId || index}>
                    <td>{index + 1}</td>
                    <td>{item.nom}</td>
                    <td>{item.adresse}</td>
                    <td>
                      {item.localite
                        ? `${item.localite.quartier} - ${item.localite.ville}`
                        : "-"}
                    </td>
                    <td>{item.email || "-"}</td>
                    <td>{item.telephone || "-"}</td>
                    <td>
                      <span
                        className={`badge ${
                          item.isActive ? "bg-success" : "bg-secondary"
                        }`}
                      >
                        {item.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          className="btn btn-sm btn-warning"
                          onClick={() => onEdit(item)}
                        >
                          Modifier
                        </button>

                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => onDelete(item)}
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center text-muted py-4">
                    Aucune paroisse trouvée
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}