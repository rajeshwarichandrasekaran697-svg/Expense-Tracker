import API from "../../services/api";

const register = async (userData) => {
  const response = await API.post("/auth/register", userData);

  if (response.data.token) {
    localStorage.setItem("accessToken", response.data.token);
  }

  return response.data;
};

const login = async (userData) => {
  const response = await API.post("/auth/login", userData);

  if (response.data.token) {
    localStorage.setItem("accessToken", response.data.token);
  }

  return response.data;
};

const getProfile = async () => {
  const response = await API.get("/auth/profile");
  return response.data;
};

// Logout user
const logout = async () => {
  const response = await API.post("/auth/logout");

  localStorage.removeItem("accessToken");

  return response.data;
};

const authService = {
  register,
  login,
  logout,
  getProfile,
};

export default authService;
