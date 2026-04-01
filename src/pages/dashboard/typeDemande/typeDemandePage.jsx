import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import PageHeader from "../../../components/common/PageHeader";
import Loader from "../../../components/common/Loader";
import ConfirmModal from "../../../components/common/ConfirmModal";
import TypeDemandeForm from "../../../components/typeDemande/TypeDemandeForm";
import TypeDemandeList from "../../../components/typeDemande/TypeDemandeList";
import {
  createTypeDemande,
  deleteTypeDemande,
  getAllTypeDemandes,
  updateTypeDemande,
} from "../../../api/typeDemandeApi";
import { getAllParoisses } from "../../../api/paroisseApi";
import { getApiErrorMessage } from "../../../utils/apiError";

export default function TypeDemandePage() {
  const [typeDemandes, setTypeDemandes] = useState([]);
  const [paroisses, setParoisses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [selectedTypeDemande, setSelectedTypeDemande] = useState(null);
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

      const [typeDemandesData, paroissesData] = await Promise.all([
        getAllTypeDemandes(),
        getAllParoisses(),
      ]);

      setTypeDemandes(normalizeList(typeDemandesData));
      setParoisses(normalizeList(paroissesData));
    } catch (error) {
      console.error(error);
      toast.error(
        getApiErrorMessage(error, "Erreur lors du chargement des données")
      );
      setTypeDemandes([]);
      setParoisses([]);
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

      if (selectedTypeDemande?.publicId) {
        await updateTypeDemande(selectedTypeDemande.publicId, payload);
        toast.success("Type de demande modifié avec succès");
      } else {
        await createTypeDemande(payload);
        toast.success("Type de demande créé avec succès");
      }

      setSelectedTypeDemande(null);
      await fetchData();
    } catch (error) {
      console.error(error);
      toast.error(
        getApiErrorMessage(error, "Erreur lors de l'enregistrement")
      );
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      if (!deleteTarget?.publicId) return;

      await deleteTypeDemande(deleteTarget.publicId);
      toast.success("Type de demande supprimé avec succès");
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
        title="Gestion des types de demande"
        subtitle="Ajout, modification et suppression des types de demande"
      />

      <TypeDemandeForm
        selectedTypeDemande={selectedTypeDemande}
        paroisses={Array.isArray(paroisses) ? paroisses : []}
        onSubmit={handleSubmit}
        onCancel={() => setSelectedTypeDemande(null)}
        loading={formLoading}
      />

      {loading ? (
        <Loader />
      ) : (
        <TypeDemandeList
          typeDemandes={Array.isArray(typeDemandes) ? typeDemandes : []}
          onEdit={setSelectedTypeDemande}
          onDelete={setDeleteTarget}
        />
      )}

      <ConfirmModal
        show={!!deleteTarget}
        title="Confirmer la suppression"
        message={`Voulez-vous vraiment supprimer le type de demande "${
          deleteTarget?.libelle || ""
        }" ?`}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}