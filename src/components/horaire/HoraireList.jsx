import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { JOURS_SEMAINE } from "../../constants/jourSemaine";

const defaultValues = {
  libelle: "",
  heureDebut: "",
  heureFin: "",
  jourSemaine: "",
  paroissePublicId: "",
  isActive: true,
};

export default function HoraireForm({
  selectedHoraire,
  paroisses,
  onSubmit,
  onCancel,
  loading,
}) {
  const { register, handleSubmit, reset } = useForm({ defaultValues });

  useEffect(() => {
    if (selectedHoraire) {
      reset({
        libelle: selectedHoraire.libelle || "",
        heureDebut: selectedHoraire.heureDebut || "",
        heureFin: selectedHoraire.heureFin || "",
        jourSemaine: selectedHoraire.jourSemaine || "",
        paroissePublicId:
          selectedHoraire.paroisse?.publicId ||
          selectedHoraire.paroissePublicId ||
          "",
        isActive: selectedHoraire.isActive ?? true,
      });
    } else {
      reset(defaultValues);
    }
  }, [selectedHoraire, reset]);

  const submitForm = (values) => {
    onSubmit({
      ...values,
      isActive: !!values.isActive,
    });
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5 className="fw-bold mb-3">
          {selectedHoraire ? "Modifier horaire" : "Ajouter horaire"}
        </h5>

        <form onSubmit={handleSubmit(submitForm)}>
          <div className="row g-3">

            <div className="col-md-4">
              <label>Libellé</label>
              <input className="form-control" {...register("libelle")} required />
            </div>

            <div className="col-md-4">
              <label>Heure début</label>
              <input type="time" className="form-control" {...register("heureDebut")} required />
            </div>

            <div className="col-md-4">
              <label>Heure fin</label>
              <input type="time" className="form-control" {...register("heureFin")} required />
            </div>

            <div className="col-md-4">
              <label>Jour</label>
              <select className="form-select" {...register("jourSemaine")} required>
                <option value="">Choisir</option>
                {JOURS_SEMAINE.map((j) => (
                  <option key={j} value={j}>{j}</option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label>Paroisse</label>
              <select className="form-select" {...register("paroissePublicId")} required>
                <option value="">Choisir</option>
                {paroisses.map((p) => (
                  <option key={p.publicId} value={p.publicId}>
                    {p.nom}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4 d-flex align-items-end">
              <div className="form-check">
                <input type="checkbox" className="form-check-input" {...register("isActive")} />
                <label className="form-check-label">Actif</label>
              </div>
            </div>

          </div>

          <div className="mt-3 d-flex gap-2">
            <button className="btn btn-success" disabled={loading}>
              {loading ? "..." : "Enregistrer"}
            </button>

            {selectedHoraire && (
              <button type="button" className="btn btn-secondary" onClick={onCancel}>
                Annuler
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}