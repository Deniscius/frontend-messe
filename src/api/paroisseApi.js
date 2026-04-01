import API from "./axios";

export const getAllParoisses = async () => {
  const response = await API.get("/paroisses");
  return response.data;
};

export const createParoisse = async (payload) => {
  const response = await API.post("/paroisses", payload);
  return response.data;
};

export const updateParoisse = async (publicId, payload) => {
  const response = await API.put(`/paroisses/${publicId}`, payload);
  return response.data;
};

export const deleteParoisse = async (publicId) => {
  const response = await API.delete(`/paroisses/${publicId}`);
  return response.data;
};