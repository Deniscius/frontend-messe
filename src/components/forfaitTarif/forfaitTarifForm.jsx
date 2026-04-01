import { useEffect } from "react";
import { useForm } from "react-hook-form";

const defaultValues = {
  codeForfait: "",
  nomForfait: "",
  montantForfait: "",
  nombreJour: "",
  nombreCelebration: "",
  joursAutorise: "",
  heurePersonnalise: false,
  libelle: "",
  isActive: true,
  typeDemandePublicId: "",
};

export default function ForfaitTarifForm({
  selectedForfait,
  typeDemandes,
  onSubmit,
  onCancel,
  loading,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues,
  });

  useEffect(() => {
    if (selectedForfait) {
      reset({
        codeForfait: selectedForfait.codeForfait || "",
        nomForfait: selectedForfait.nomForfait || "",
        montantForfait:
          selectedForfait.montantForfait !== null &&
          selectedForfait.montantForfait !== undefined
            ? selectedForfait.montantForfait
            : "",
        nombreJour:
          selectedForfait.nombreJour !== null &&
          selectedForfait.nombreJour !== undefined
            ? selectedForfait.nombreJour
            : "",
        nombreCelebration:
          selectedForfait.nombreCelebration !== null &&
          selectedForfait.nombreCelebration !== undefined
            ? selectedForfait.nombreCelebration
            : "",
        joursAutorise:
          selectedForfait.joursAutorise !== null &&
          selectedForfait.joursAutorise !== undefined
            ? selectedForfait.joursAutorise
            : "",
        heurePersonnalise: !!selectedForfait.heurePersonnalise,
        libelle: selectedForfait.libelle || "",
        isActive:
          typeof selectedForfait.isActive === "boolean"
            ? selectedForfait.isActive
            : true,
        typeDemandePublicId:
          selectedForfait.typeDemande?.publicId ||
          selectedForfait.typeDemandePublicId ||
          "",
      });
    } else {
      reset(defaultValues);
    }
  }, [selectedForfait, reset]);

  const submitForm = (values) => {
    const payload = {
      codeForfait: values.codeForfait.trim(),
      nomForfait: values.nomForfait.trim(),
      montantForfait:
        values.montantForfait === "" ? null : Number(values.montantForfait),
      nombreJour: values.nombreJour === "" ? null : Number(values.nombreJour),
      nombreCelebration:
        values.nombreCelebration === "" ? null : Number(values.nombreCelebration),
      joursAutorise:
        values.joursAutorise === "" ? null : Number(values.joursAutorise),
      heurePersonnalise: !!values.heurePersonnalise,
      libelle: values.libelle.trim(),
      isActive: !!values.isActive,
      typeDemandePublicId: values.typeDemandePublicId,
    };

    onSubmit(payload);
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5 className="mb-3 fw-bold">
          {selectedForfait ? "Modifier un forfait" : "Ajouter un forfait"}
        </h5>

        <form onSubmit={handleSubmit(submitForm)} noValidate>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Code forfait</label>
              <input
                type="text"
                className={`form-control ${errors.codeForfait ? "is-invalid" : ""}`}
                maxLength={50}
                {...register("codeForfait", {
                  required: "Le code forfait est obligatoire",
                  minLength: {
                    value: 2,
                    message: "Minimum 2 caractères",
                  },
                })}
              />
              {errors.codeForfait && (
                <div className="invalid-feedback">{errors.codeForfait.message}</div>
              )}
            </div>

            <div className="col-md-4">
              <label className="form-label">Nom forfait</label>
              <input
                type="text"
                className={`form-control ${errors.nomForfait ? "is-invalid" : ""}`}
                maxLength={150}
                {...register("nomForfait", {
                  required: "Le nom du forfait est obligatoire",
                })}
              />
              {errors.nomForfait && (
                <div className="invalid-feedback">{errors.nomForfait.message}</div>
              )}
            </div>

            <div className="col-md-4">
              <label className="form-label">Type de demande</label>
              <select
                className={`form-select ${
                  errors.typeDemandePublicId ? "is-invalid" : ""
                }`}
                {...register("typeDemandePublicId", {
                  required: "Le type de demande est obligatoire",
                })}
              >
                <option value="">Sélectionner un type</option>
                {Array.isArray(typeDemandes) &&
                  typeDemandes.map((item) => (
                    <option key={item.publicId} value={item.publicId}>
                      {item.libelle}
                    </option>
                  ))}
              </select>
              {errors.typeDemandePublicId && (
                <div className="invalid-feedback">
                  {errors.typeDemandePublicId.message}
                </div>
              )}
            </div>

            <div className="col-md-4">
              <label className="form-label">Montant forfait</label>
              <input
                type="number"
                step="0.01"
                min="0"
                className={`form-control ${
                  errors.montantForfait ? "is-invalid" : ""
                }`}
                {...register("montantForfait", {
                  required: "Le montant est obligatoire",
                  min: {
                    value: 0,
                    message: "Le montant doit être positif",
                  },
                })}
              />
              {errors.montantForfait && (
                <div className="invalid-feedback">
                  {errors.montantForfait.message}
                </div>
              )}
            </div>

            <div className="col-md-4">
              <label className="form-label">Nombre de jours</label>
              <input
                type="number"
                min="0"
                className="form-control"
                {...register("nombreJour")}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Nombre de célébrations</label>
              <input
                type="number"
                min="0"
                className="form-control"
                {...register("nombreCelebration")}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Jours autorisés</label>
              <input
                type="number"
                min="0"
                className="form-control"
                {...register("joursAutorise")}
              />
            </div>

            <div className="col-md-8">
              <label className="form-label">Libellé</label>
              <input
                type="text"
                className="form-control"
                maxLength={255}
                {...register("libelle")}
              />
            </div>

            <div className="col-md-6 d-flex align-items-end">
              <div className="form-check">
                <input
                  id="heurePersonnalise"
                  type="checkbox"
                  className="form-check-input"
                  {...register("heurePersonnalise")}
                />
                <label className="form-check-label" htmlFor="heurePersonnalise">
                  Heure personnalisée autorisée
                </label>
              </div>
            </div>

            <div className="col-md-6 d-flex align-items-end">
              <div className="form-check">
                <input
                  id="isActive"
                  type="checkbox"
                  className="form-check-input"
                  {...register("isActive")}
                />
                <label className="form-check-label" htmlFor="isActive">
                  Forfait actif
                </label>
              </div>
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-success" disabled={loading}>
              {loading
                ? "Enregistrement..."
                : selectedForfait
                ? "Mettre à jour"
                : "Ajouter"}
            </button>

            {selectedForfait ? (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCancel}
              >
                Annuler
              </button>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  );
}