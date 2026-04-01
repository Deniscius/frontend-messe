import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  TYPE_DEMANDE_ALLOWED_VALUES,
  TYPE_DEMANDE_OPTIONS,
} from "../../constants/typeDemande";

const schema = z.object({
  libelle: z
    .string()
    .trim()
    .min(2, "Le libellé doit contenir au moins 2 caractères")
    .max(150, "Le libellé ne doit pas dépasser 150 caractères"),
  description: z
    .string()
    .trim()
    .max(255, "La description ne doit pas dépasser 255 caractères")
    .optional()
    .or(z.literal("")),
  typeDemandeEnum: z
    .string()
    .refine((value) => TYPE_DEMANDE_ALLOWED_VALUES.includes(value), {
      message: "Type principal invalide",
    }),
  paroissePublicId: z
    .string()
    .trim()
    .min(1, "La paroisse est obligatoire"),
  isActive: z.boolean(),
});

const defaultValues = {
  libelle: "",
  description: "",
  typeDemandeEnum: "",
  paroissePublicId: "",
  isActive: true,
};

export default function TypeDemandeForm({
  selectedTypeDemande,
  paroisses,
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
    resolver: zodResolver(schema),
    defaultValues,
  });

  const normalizedParoisses = useMemo(() => {
    return Array.isArray(paroisses) ? paroisses : [];
  }, [paroisses]);

  useEffect(() => {
    if (selectedTypeDemande) {
      reset({
        libelle: selectedTypeDemande.libelle || "",
        description: selectedTypeDemande.description || "",
        typeDemandeEnum:
          selectedTypeDemande.typeDemandeEnum ||
          selectedTypeDemande.typePrincipal ||
          "",
        paroissePublicId:
          selectedTypeDemande.paroisse?.publicId ||
          selectedTypeDemande.paroissePublicId ||
          "",
        isActive:
          typeof selectedTypeDemande.isActive === "boolean"
            ? selectedTypeDemande.isActive
            : true,
      });
    } else {
      reset(defaultValues);
    }
  }, [selectedTypeDemande, reset]);

  const submitForm = (values) => {
    const payload = {
      libelle: values.libelle.trim(),
      description: values.description?.trim() || "",
      typeDemandeEnum: values.typeDemandeEnum,
      paroissePublicId: values.paroissePublicId,
      isActive: values.isActive,
    };

    onSubmit(payload);
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h5 className="mb-3 fw-bold">
          {selectedTypeDemande
            ? "Modifier un type de demande"
            : "Ajouter un type de demande"}
        </h5>

        <form onSubmit={handleSubmit(submitForm)} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Libellé</label>
              <input
                type="text"
                className={`form-control ${errors.libelle ? "is-invalid" : ""}`}
                maxLength={150}
                autoComplete="off"
                {...register("libelle")}
              />
              {errors.libelle ? (
                <div className="invalid-feedback">{errors.libelle.message}</div>
              ) : null}
            </div>

            <div className="col-md-6">
              <label className="form-label">Paroisse</label>
              <select
                className={`form-select ${
                  errors.paroissePublicId ? "is-invalid" : ""
                }`}
                {...register("paroissePublicId")}
              >
                <option value="">Sélectionner une paroisse</option>
                {normalizedParoisses.map((item) => (
                  <option key={item.publicId} value={item.publicId}>
                    {item.nom}
                  </option>
                ))}
              </select>
              {errors.paroissePublicId ? (
                <div className="invalid-feedback">
                  {errors.paroissePublicId.message}
                </div>
              ) : null}
            </div>

            <div className="col-md-6">
              <label className="form-label">Type principal</label>
              <select
                className={`form-select ${
                  errors.typeDemandeEnum ? "is-invalid" : ""
                }`}
                {...register("typeDemandeEnum")}
              >
                <option value="">Sélectionner un type</option>
                {TYPE_DEMANDE_OPTIONS.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
              {errors.typeDemandeEnum ? (
                <div className="invalid-feedback">
                  {errors.typeDemandeEnum.message}
                </div>
              ) : null}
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
                  Type actif
                </label>
              </div>
            </div>

            <div className="col-12">
              <label className="form-label">Description</label>
              <textarea
                rows="3"
                className={`form-control ${
                  errors.description ? "is-invalid" : ""
                }`}
                maxLength={255}
                {...register("description")}
              />
              {errors.description ? (
                <div className="invalid-feedback">
                  {errors.description.message}
                </div>
              ) : null}
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-success" disabled={loading}>
              {loading
                ? "Enregistrement..."
                : selectedTypeDemande
                ? "Mettre à jour"
                : "Ajouter"}
            </button>

            {selectedTypeDemande ? (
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