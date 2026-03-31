import API from "./axios";

export const getAllLocalites = async () => {
  const response = await API.get("/localites");
  return response.data;
};

export const createLocalite = async (payload) => {
  const response = await API.post("/localites", payload);
  return response.data;
};

export const updateLocalite = async (publicId, payload) => {
  const response = await API.put(`/localites/${publicId}`, payload);
  return response.data;
};

export const deleteLocalite = async (publicId) => {
  const response = await API.delete(`/localites/${publicId}`);
  return response.data;
};