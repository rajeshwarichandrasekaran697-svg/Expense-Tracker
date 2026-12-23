import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import expenseService from "./expenseService";

// Add Expense
export const addExpense = createAsyncThunk(
  "expenses/add",
  async (expenseData, thunkAPI) => {
    try {
      return await expenseService.addExpense(expenseData);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to add expense",
      );
    }
  },
);

// Get Expenses
export const getExpenses = createAsyncThunk(
  "expenses/getAll",
  async (params, thunkAPI) => {
    try {
      return await expenseService.getExpenses(params);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch expenses",
      );
    }
  },
);

// Update Expense
export const updateExpense = createAsyncThunk(
  "expenses/update",
  async ({ id, expenseData }, thunkAPI) => {
    try {
      return await expenseService.updateExpense(id, expenseData);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to update expense",
      );
    }
  },
);

// Delete Expense
export const deleteExpense = createAsyncThunk(
  "expenses/delete",
  async (id, thunkAPI) => {
    try {
      await expenseService.deleteExpense(id);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to delete expense",
      );
    }
  },
);

const initialState = {
  expenses: [],
  totalAmount: 0,
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: "",
};

const expenseSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {
    resetExpenseState: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = false;
      state.message = "";
    },
  },
  extraReducers: (builder) => {
    builder
      // Add
      .addCase(addExpense.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addExpense.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.expenses.unshift(action.payload.expense);
        state.totalAmount += action.payload.expense.amount;
      })
      .addCase(addExpense.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // Get
      .addCase(getExpenses.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getExpenses.fulfilled, (state, action) => {
        state.isLoading = false;
        state.expenses = action.payload.expenses;
        state.totalAmount = action.payload.totalAmount;
      })
      .addCase(getExpenses.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // Update
      .addCase(updateExpense.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateExpense.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;

        const updatedExpense = action.payload.expense;
        const index = state.expenses.findIndex(
          (expense) => expense._id === updatedExpense._id,
        );

        if (index !== -1) {
          state.totalAmount +=
            updatedExpense.amount - state.expenses[index].amount;
          state.expenses[index] = updatedExpense;
        }
      })
      .addCase(updateExpense.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      // Delete
      .addCase(deleteExpense.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteExpense.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;

        const deletedExpense = state.expenses.find(
          (expense) => expense._id === action.payload,
        );

        if (deletedExpense) {
          state.totalAmount -= deletedExpense.amount;
        }

        state.expenses = state.expenses.filter(
          (expense) => expense._id !== action.payload,
        );
      })
      .addCase(deleteExpense.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { resetExpenseState } = expenseSlice.actions;
export default expenseSlice.reducer;
