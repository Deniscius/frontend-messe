import { useEffect, useState } from "react";

const initialState = {
  quartier: "",
  ville: "",
};

export default function LocaliteForm({
  selectedLocalite,
  onSubmit,
  onCancel,
  loading,
}) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (selectedLocalite) {
      setForm({
        quartier: selectedLocalite.quartier || "",
        ville: selectedLocalite.ville || "",
      });
    } else {
      setForm(initialState);
    }
  }, [selectedLocalite]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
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
          {selectedLocalite ? "Modifier une localité" : "Ajouter une localité"}
        </h5>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Quartier</label>
              <input
                type="text"
                name="quartier"
                className="form-control"
                value={form.quartier}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Ville</label>
              <input
                type="text"
                name="ville"
                className="form-control"
                value={form.ville}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-success" disabled={loading}>
              {loading
                ? "Enregistrement..."
                : selectedLocalite
                ? "Mettre à jour"
                : "Ajouter"}
            </button>

            {selectedLocalite ? (
              <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
                Annuler
              </button>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  );
}