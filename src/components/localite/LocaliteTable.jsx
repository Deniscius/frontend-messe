export default function LocaliteTable({ localites, onEdit, onDelete }) {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Quartier</th>
                <th>Ville</th>
                <th>Public ID</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {localites.length > 0 ? (
                localites.map((item, index) => (
                  <tr key={item.publicId || index}>
                    <td>{index + 1}</td>
                    <td>{item.quartier}</td>
                    <td>{item.ville}</td>
                    <td className="small text-muted">{item.publicId}</td>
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
                  <td colSpan="5" className="text-center text-muted py-4">
                    Aucune localité trouvée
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