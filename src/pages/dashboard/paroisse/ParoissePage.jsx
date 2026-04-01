import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PageHeader from "../../../components/common/PageHeader";
import Loader from "../../../components/common/Loader";
import ConfirmModal from "../../../components/common/ConfirmModal";
import ParoisseForm from "../../../components/paroisse/ParoisseForm";
import ParoisseTable from "../../../components/paroisse/ParoisseTable";
import {
  createParoisse,
  deleteParoisse,
  getAllParoisses,
  updateParoisse,
} from "../../../api/paroisseApi";
import { getAllLocalites } from "../../../api/localiteApi";

export default function ParoissePage() {
  const [paroisses, setParoisses] = useState([]);
  const [localites, setLocalites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [selectedParoisse, setSelectedParoisse] = useState(null);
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

      const [paroissesData, localitesData] = await Promise.all([
        getAllParoisses(),
        getAllLocalites(),
      ]);

      setParoisses(normalizeList(paroissesData));
      setLocalites(normalizeList(localitesData));
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors du chargement des données");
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

      if (selectedParoisse?.publicId) {
        await updateParoisse(selectedParoisse.publicId, payload);
        toast.success("Paroisse modifiée avec succès");
      } else {
        await createParoisse(payload);
        toast.success("Paroisse créée avec succès");
      }

      setSelectedParoisse(null);
      await fetchData();
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de l'enregistrement");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      if (!deleteTarget?.publicId) return;

      await deleteParoisse(deleteTarget.publicId);
      toast.success("Paroisse supprimée avec succès");
      setDeleteTarget(null);
      await fetchData();
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de la suppression");
    }
  };

  return (
    <div>
      <PageHeader
        title="Gestion des paroisses"
        subtitle="Ajout, modification et suppression des paroisses"
      />

      <ParoisseForm
        selectedParoisse={selectedParoisse}
        localites={localites}
        onSubmit={handleSubmit}
        onCancel={() => setSelectedParoisse(null)}
        loading={formLoading}
      />

      {loading ? (
        <Loader />
      ) : (
        <ParoisseTable
          paroisses={paroisses}
          onEdit={setSelectedParoisse}
          onDelete={setDeleteTarget}
        />
      )}

      <ConfirmModal
        show={!!deleteTarget}
        title="Confirmer la suppression"
        message={`Voulez-vous vraiment supprimer la paroisse "${
          deleteTarget?.nom || ""
        }" ?`}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}