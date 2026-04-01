import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PageHeader from "../../../components/common/PageHeader";
import Loader from "../../../components/common/Loader";
import ConfirmModal from "../../../components/common/ConfirmModal";
import ForfaitTarifForm from "../../../components/forfaitTarif/ForfaitTarifForm";
import ForfaitTarifList from "../../../components/forfaitTarif/ForfaitTarifList";
import {
  createForfaitTarif,
  deleteForfaitTarif,
  getAllForfaitsTarifs,
  updateForfaitTarif,
} from "../../../api/forfaitTarifApi";
import { getAllTypeDemandes } from "../../../api/typeDemandeApi";
import { getApiErrorMessage } from "../../../utils/apiError";

export default function ForfaitTarifPage() {
  const [forfaits, setForfaits] = useState([]);
  const [typeDemandes, setTypeDemandes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [selectedForfait, setSelectedForfait] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const normalizeList = (data) => {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.content)) return data.content;
    if (Array.isArray(data?.data)) return data.data;
    return [];
  };

  const fetchData = async () => {
    try {
      setLoading(true);

      const [forfaitsData, typeDemandesData] = await Promise.all([
        getAllForfaitsTarifs(),
        getAllTypeDemandes(),
      ]);

      setForfaits(normalizeList(forfaitsData));
      setTypeDemandes(normalizeList(typeDemandesData));
    } catch (error) {
      console.error(error);
      toast.error(getApiErrorMessage(error, "Erreur lors du chargement des données"));
      setForfaits([]);
      setTypeDemandes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (payload) => {
    try {
      setFormLoading(true);

      if (selectedForfait?.publicId) {
        await updateForfaitTarif(selectedForfait.publicId, payload);
        toast.success("Forfait modifié avec succès");
      } else {
        await createForfaitTarif(payload);
        toast.success("Forfait créé avec succès");
      }

      setSelectedForfait(null);
      await fetchData();
    } catch (error) {
      console.error(error);
      toast.error(getApiErrorMessage(error, "Erreur lors de l'enregistrement"));
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      if (!deleteTarget?.publicId) return;

      await deleteForfaitTarif(deleteTarget.publicId);
      toast.success("Forfait supprimé avec succès");
      setDeleteTarget(null);
      await fetchData();
    } catch (error) {
      console.error(error);
      toast.error(getApiErrorMessage(error, "Erreur lors de la suppression"));
    }
  };

  return (
    <div>
      <PageHeader
        title="Gestion des forfaits tarifaires"
        subtitle="Ajout, modification et suppression des forfaits"
      />

      <ForfaitTarifForm
        selectedForfait={selectedForfait}
        typeDemandes={Array.isArray(typeDemandes) ? typeDemandes : []}
        onSubmit={handleSubmit}
        onCancel={() => setSelectedForfait(null)}
        loading={formLoading}
      />

      {loading ? (
        <Loader />
      ) : (
        <ForfaitTarifList
          forfaits={Array.isArray(forfaits) ? forfaits : []}
          onEdit={setSelectedForfait}
          onDelete={setDeleteTarget}
        />
      )}

      <ConfirmModal
        show={!!deleteTarget}
        title="Confirmer la suppression"
        message={`Voulez-vous vraiment supprimer le forfait "${
          deleteTarget?.nomForfait || ""
        }" ?`}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}