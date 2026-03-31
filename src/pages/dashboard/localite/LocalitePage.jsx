import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PageHeader from "../../../components/common/PageHeader";
import Loader from "../../../components/common/Loader";
import ConfirmModal from "../../../components/common/ConfirmModal";
import LocaliteForm from "../../../components/localite/LocaliteForm";
import LocaliteTable from "../../../components/localite/LocaliteTable";
import {
  getAllLocalites,
  createLocalite,
  updateLocalite,
  deleteLocalite,
} from "../../../api/localiteApi";

export default function LocalitePage() {
  const [localites, setLocalites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [selectedLocalite, setSelectedLocalite] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchLocalites = async () => {
    try {
      setLoading(true);
      const data = await getAllLocalites();

      if (Array.isArray(data)) {
        setLocalites(data);
      } else if (Array.isArray(data?.content)) {
        setLocalites(data.content);
      } else {
        setLocalites([]);
      }
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors du chargement des localités");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocalites();
  }, []);

  const handleSubmit = async (payload) => {
    try {
      setFormLoading(true);

      if (selectedLocalite?.publicId) {
        await updateLocalite(selectedLocalite.publicId, payload);
        toast.success("Localité modifiée avec succès");
      } else {
        await createLocalite(payload);
        toast.success("Localité créée avec succès");
      }

      setSelectedLocalite(null);
      await fetchLocalites();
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

      await deleteLocalite(deleteTarget.publicId);
      toast.success("Localité supprimée avec succès");
      setDeleteTarget(null);
      await fetchLocalites();
    } catch (error) {
      console.error(error);
      toast.error("Erreur lors de la suppression");
    }
  };

  return (
    <div>
      <PageHeader
        title="Gestion des localités"
        subtitle="Ajout, modification et suppression des localités"
      />

      <LocaliteForm
        selectedLocalite={selectedLocalite}
        onSubmit={handleSubmit}
        onCancel={() => setSelectedLocalite(null)}
        loading={formLoading}
      />

      {loading ? (
        <Loader />
      ) : (
        <LocaliteTable
          localites={localites}
          onEdit={setSelectedLocalite}
          onDelete={setDeleteTarget}
        />
      )}

      <ConfirmModal
        show={!!deleteTarget}
        title="Confirmer la suppression"
        message={`Voulez-vous vraiment supprimer la localité "${
          deleteTarget?.quartier || ""
        }" ?`}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}