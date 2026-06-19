import api from "../services/api.js";

export const getUsers = async () => {
  const res = await api.get("/admin/users");
  return res.data.data;
};

export const getUserDetails = async (id: string) => {
  const res = await api.get(`/admin/users/${id}`);
  return res.data.data;
};

export const getUserChallenges = async (id: string) => {
  const res = await api.get(`/admin/users/${id}/challenges`);
  return res.data.data;
};

export const getUserDemoOrders = async (id: string) => {
  const res = await api.get(`/admin/users/${id}/demo-orders`);
  return res.data.data;
};

export const getUserDemoWallet = async (id: string) => {
  const res = await api.get(`/admin/users/${id}/demo-wallet`);
  return res.data.data;
};

export const getUserCoinTransactions = async (id: string) => {
  const res = await api.get(`/admin/users/${id}/coin-transactions`);
  return res.data.data;
};

export const getUserCoins = async (id: string) => {
  const res = await api.get(`/admin/users/${id}/coins`);
  return res.data.data;
};

export const getUserWishlist = async (id: string) => {
  const res = await api.get(`/admin/users/${id}/wishlist`);
  return res.data.data;
};

export const getWebsiteContacts = async () => {
  const res = await api.get("/admin/website-contacts");
  return res.data.data;
};

export const getDashboardStats = async () => {
  const response = await api.get("/admin/dashboard-stats");
  return response.data.data;
};