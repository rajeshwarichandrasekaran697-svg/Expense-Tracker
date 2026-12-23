import API from "../../services/api";

const addExpense = async (expenseData) => {
  const response = await API.post("/expenses", expenseData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

const getExpenses = async (params = {}) => {
  const response = await API.get("/expenses", { params });
  return response.data;
};

const updateExpense = async (id, expenseData) => {
  const response = await API.put(`/expenses/${id}`, expenseData);
  return response.data;
};

const deleteExpense = async (id) => {
  const response = await API.delete(`/expenses/${id}`);
  return response.data;
};

const expenseService = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
};

export default expenseService;
