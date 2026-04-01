export default function ForfaitTarifList({
  forfaits = [],
  onEdit = () => {},
  onDelete = () => {},
}) {
  const safeForfaits = Array.isArray(forfaits) ? forfaits : [];

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Code</th>
                <th>Nom</th>
                <th>Montant</th>
                <th>Nb jours</th>
                <th>Nb célébrations</th>
                <th>Jours autorisés</th>
                <th>Heure perso</th>
                <th>Type demande</th>
                <th>Statut</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {safeForfaits.length > 0 ? (
                safeForfaits.map((item, index) => (
                  <tr key={item.publicId || index}>
                    <td>{index + 1}</td>
                    <td>{item.codeForfait || "-"}</td>
                    <td>{item.nomForfait || "-"}</td>
                    <td>{item.montantForfait || "-"}</td>
                    <td>{item.nombreJour ?? "-"}</td>
                    <td>{item.nombreCelebration ?? "-"}</td>
                    <td>{item.joursAutorise ?? "-"}</td>
                    <td>{item.heurePersonnalise ? "Oui" : "Non"}</td>
                    <td>{item.typeDemande?.libelle || "-"}</td>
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
                  <td colSpan="11" className="text-center text-muted py-4">
                    Aucun forfait trouvé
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