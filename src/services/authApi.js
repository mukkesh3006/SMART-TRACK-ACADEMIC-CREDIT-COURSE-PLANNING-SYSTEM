import api from "@/services/api";

/**
 * All auth-related HTTP calls live here — components/hooks never call axios directly.
 * Matches the architecture's /api/auth/* endpoints.
 */
export const authApi = {
  register: async ({ name, email, password, department, batch, rollNumber }) => {
    const { data } = await api.post("/auth/register", {
      name,
      email,
      password,
      department,
      batch,
      rollNumber,
    });
    return data;
  },

  login: async ({ email, password }) => {
    const { data } = await api.post("/auth/login", { email, password });
    return data;
  },

  me: async () => {
    const { data } = await api.get("/auth/me");
    return data;
  },
};
