import API from "./axios";

export const getAllTypeDemandes = async () => {
  const response = await API.get("/type-demandes");
  return response.data;
};

export const createTypeDemande = async (payload) => {
  const response = await API.post("/type-demandes", payload);
  return response.data;
};

export const updateTypeDemande = async (publicId, payload) => {
  const response = await API.put(`/type-demandes/${publicId}`, payload);
  return response.data;
};

export const deleteTypeDemande = async (publicId) => {
  const response = await API.delete(`/type-demandes/${publicId}`);
  return response.data;
};