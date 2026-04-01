import API from "./axios";

export const getAllHoraires = async () => {
  const response = await API.get("/horaires");
  return response.data;
};

export const createHoraire = async (payload) => {
  const response = await API.post("/horaires", payload);
  return response.data;
};

export const updateHoraire = async (publicId, payload) => {
  const response = await API.put(`/horaires/${publicId}`, payload);
  return response.data;
};

export const deleteHoraire = async (publicId) => {
  const response = await API.delete(`/horaires/${publicId}`);
  return response.data;
};