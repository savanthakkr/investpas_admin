import api from "../services/api.js";

export const getUsers = async () => {
  const res = await api.get("/admin/users");
  return res.data.data;
};

export const getUserDetails = async (id: string) => {
  const res = await api.get(`/admin/users/${id}`);
  return res.data.data;
};