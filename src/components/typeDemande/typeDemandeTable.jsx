export default function TypeDemandeTable({
  typeDemandes = [],
  onEdit,
  onDelete,
}) {
  const safeTypeDemandes = Array.isArray(typeDemandes) ? typeDemandes : [];

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Libellé</th>
                <th>Description</th>
                <th>Type principal</th>
                <th>Paroisse</th>
                <th>Statut</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {safeTypeDemandes.length > 0 ? (
                safeTypeDemandes.map((item, index) => (
                  <tr key={item.publicId || index}>
                    <td>{index + 1}</td>
                    <td>{item.libelle || "-"}</td>
                    <td>{item.description || "-"}</td>
                    <td>{item.typeDemandeEnum || item.typePrincipal || "-"}</td>
                    <td>{item.paroisse?.nom || "-"}</td>
                    <td>
                      <span
                        className={`badge ${
                          item.isActive ? "bg-success" : "bg-secondary"
                        }`}
                      >
                        {item.isActive ? "Actif" : "Inactif"}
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
                  <td colSpan="7" className="text-center text-muted py-4">
                    Aucun type de demande trouvé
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