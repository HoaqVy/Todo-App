
import api from "./api";

export const testConnection = async () => {
  const response = await api.get("/api/test");
  return response.data;
};
