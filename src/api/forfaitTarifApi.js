import API from "./axios";

export const getAllForfaitsTarifs = async () => {
  const response = await API.get("/forfait-tarifs");
  return response.data;
};

export const createForfaitTarif = async (payload) => {
  const response = await API.post("/forfait-tarifs", payload);
  return response.data;
};

export const updateForfaitTarif = async (publicId, payload) => {
  const response = await API.put(`/forfait-tarifs/${publicId}`, payload);
  return response.data;
};

export const deleteForfaitTarif = async (publicId) => {
  const response = await API.delete(`/forfait-tarifs/${publicId}`);
  return response.data;
};