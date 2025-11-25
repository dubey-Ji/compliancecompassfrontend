import axiosInstance from "../config/axiosInstance";

export const authService = {
  async register(name, email, password) {
    const response = await axiosInstance.post("/auth/register", {
      name,
      email,
      password,
    });
    return response.data;
  },

  async login(email, password) {
    const response = await axiosInstance.post("/auth/login", {
      email,
      password,
    });
    return response.data;
  },

  async forgotPassword(email) {
    const response = await axiosInstance.post("/auth/forgot-password", {
      email,
    });
    return response.data;
  },

  async resetPassword(token, password) {
    const response = await axiosInstance.post("/auth/reset-password", {
      token,
      password,
    });
    return response.data;
  },

  async logout() {
    const response = await axiosInstance.post("/auth/logout");
    if (response.data.success) {
      localStorage.removeItem("currentWorkspaceId");
      localStorage.removeItem("token");
    }
    return response.data;
  },
};
