export default function HoraireList({ horaires = [], onEdit, onDelete }) {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>#</th>
              <th>Libellé</th>
              <th>Jour</th>
              <th>Début</th>
              <th>Fin</th>
              <th>Paroisse</th>
              <th>Statut</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {horaires.map((h, i) => (
              <tr key={h.publicId}>
                <td>{i + 1}</td>
                <td>{h.libelle}</td>
                <td>{h.jourSemaine}</td>
                <td>{h.heureDebut}</td>
                <td>{h.heureFin}</td>
                <td>{h.paroisse?.nom}</td>
                <td>
                  <span className={`badge ${h.isActive ? "bg-success" : "bg-secondary"}`}>
                    {h.isActive ? "Actif" : "Inactif"}
                  </span>
                </td>
                <td>
                  <button onClick={() => onEdit(h)} className="btn btn-warning btn-sm me-2">
                    Modifier
                  </button>
                  <button onClick={() => onDelete(h)} className="btn btn-danger btn-sm">
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}   