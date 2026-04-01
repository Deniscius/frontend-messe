import { useEffect, useState } from "react";

const initialState = {
  nom: "",
  adresse: "",
  email: "",
  telephone: "",
  isActive: true,
  localitePublicId: "",
};

export default function ParoisseForm({
  selectedParoisse,
  localites,
  onSubmit,
  onCancel,
  loading,
}) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (selectedParoisse) {
      setForm({
        nom: selectedParoisse.nom || "",
        adresse: selectedParoisse.adresse || "",
        email: selectedParoisse.email || "",
        telephone: selectedParoisse.telephone || "",
        isActive:
          typeof selectedParoisse.isActive === "boolean"
            ? selectedParoisse.isActive
            : true,
        localitePublicId:
          selectedParoisse.localite?.publicId ||
          selectedParoisse.localitePublicId ||
          "",
      });
    } else {
      setForm(initialState);
    }
  }, [selectedParoisse]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5 className="mb-3 fw-bold">
          {selectedParoisse ? "Modifier une paroisse" : "Ajouter une paroisse"}
        </h5>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Nom</label>
              <input
                type="text"
                name="nom"
                className="form-control"
                value={form.nom}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Localité</label>
              <select
                name="localitePublicId"
                className="form-select"
                value={form.localitePublicId}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionner une localité</option>
                {localites.map((item) => (
                  <option key={item.publicId} value={item.publicId}>
                    {item.quartier} - {item.ville}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <label className="form-label">Adresse</label>
              <input
                type="text"
                name="adresse"
                className="form-control"
                value={form.adresse}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Téléphone</label>
              <input
                type="text"
                name="telephone"
                className="form-control"
                value={form.telephone}
                onChange={handleChange}
              />
            </div>

            <div className="col-12">
              <div className="form-check mt-2">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="isActive"
                  name="isActive"
                  checked={form.isActive}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor="isActive">
                  Paroisse active
                </label>
              </div>
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-success" disabled={loading}>
              {loading
                ? "Enregistrement..."
                : selectedParoisse
                ? "Mettre à jour"
                : "Ajouter"}
            </button>

            {selectedParoisse ? (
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