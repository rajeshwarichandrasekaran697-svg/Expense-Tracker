import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getExpenses,
  deleteExpense,
  updateExpense,
} from "../features/expenses/expenseSlice";
import { Trash2, Edit, X, FileImage } from "lucide-react";

function ExpenseList() {
  const dispatch = useDispatch();

  const [editingExpense, setEditingExpense] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editCategory, setEditCategory] = useState("Food");
  const [editDescription, setEditDescription] = useState("");

  const { expenses, isLoading, isError, message, totalAmount } = useSelector(
    (state) => state.expenses,
  );

  useEffect(() => {
    dispatch(getExpenses());
  }, [dispatch]);

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || expense.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      dispatch(deleteExpense(id));
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setEditTitle(expense.title);
    setEditAmount(expense.amount);
    setEditCategory(expense.category);
    setEditDescription(expense.description || "");
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      updateExpense({
        id: editingExpense._id,
        expenseData: {
          title: editTitle,
          amount: Number(editAmount),
          category: editCategory,
          description: editDescription,
        },
      }),
    );

    if (updateExpense.fulfilled.match(result)) {
      setEditingExpense(null);
      alert("Expense updated successfully!");
    }
  };

  if (isLoading && expenses.length === 0) {
    return <p className="text-center mt-6">Loading expenses...</p>;
  }

  if (isError) {
    return <p className="text-red-600 mt-6">{message}</p>;
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mt-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-5">
        Expense Timetable
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          placeholder="Search expenses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="All">All Categories</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Health">Health</option>
          <option value="Education">Education</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6">
        <p className="text-slate-500">Total Expenses</p>
        <h3 className="text-2xl font-bold text-blue-600">₹{totalAmount}</h3>
      </div>

      {editingExpense && (
        <div className="border rounded-xl p-5 mb-6 bg-slate-50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Edit Expense</h3>
            <button
              onClick={() => setEditingExpense(null)}
              className="text-gray-600"
              type="button"
            >
              <X size={22} />
            </button>
          </div>

          <form onSubmit={handleUpdate} className="space-y-4">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Expense Title"
              required
              className="w-full border rounded-lg p-3"
            />

            <input
              type="number"
              value={editAmount}
              onChange={(e) => setEditAmount(e.target.value)}
              placeholder="Amount"
              min="0.01"
              step="0.01"
              required
              className="w-full border rounded-lg p-3"
            />

            <select
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
              className="w-full border rounded-lg p-3"
            >
              {[
                "Food",
                "Travel",
                "Shopping",
                "Bills",
                "Health",
                "Education",
                "Entertainment",
                "Other",
              ].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Description"
              rows="3"
              className="w-full border rounded-lg p-3"
            />

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold disabled:opacity-50"
            >
              {isLoading ? "Updating..." : "Update Expense"}
            </button>
          </form>
        </div>
      )}

      {filteredExpenses.length === 0 ? (
        <p className="text-slate-500 text-center py-5">No expenses found.</p>
      ) : (
        <>
          {/* Mobile Expense Cards */}
          <div className="md:hidden space-y-3">
            {filteredExpenses.map((expense, index) => (
              <div
                key={expense._id}
                className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm"
              >
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <p className="text-xs text-slate-400">
                      Expense #{index + 1}
                    </p>
                    <h3 className="font-bold text-slate-800 mt-1">
                      {expense.title}
                    </h3>
                    <span className="inline-block mt-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs">
                      {expense.category}
                    </span>
                  </div>

                  <p className="text-lg font-bold text-blue-600">
                    ₹{expense.amount}
                  </p>
                </div>

                <div className="border-t mt-3 pt-3">
                  <p className="text-sm text-slate-500">Description</p>
                  <p className="text-sm text-slate-700 mt-1">
                    {expense.description || "No description"}
                  </p>
                </div>

                <div className="flex justify-between items-center mt-4">
                  {expense.billUrl ? (
                    <a
                      href={expense.billUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-green-600 font-semibold"
                    >
                      View Bill
                    </a>
                  ) : (
                    <span className="text-sm text-slate-400">No Bill</span>
                  )}

                  <div className="flex gap-4">
                    <button
                      onClick={() => handleEdit(expense)}
                      className="text-blue-600"
                      title="Edit"
                    >
                      <Edit size={19} />
                    </button>

                    <button
                      onClick={() => handleDelete(expense._id)}
                      className="text-red-600"
                      title="Delete"
                    >
                      <Trash2 size={19} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Timetable */}
          <div className="hidden md:block overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-blue-100 text-slate-700">
                  <th className="p-4 border-b">S.No</th>
                  <th className="p-4 border-b">Expense</th>
                  <th className="p-4 border-b">Category</th>
                  <th className="p-4 border-b">Description</th>
                  <th className="p-4 border-b">Amount</th>
                  <th className="p-4 border-b">Bill</th>
                  <th className="p-4 border-b">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredExpenses.map((expense, index) => (
                  <tr
                    key={expense._id}
                    className="hover:bg-blue-50 border-b border-slate-200"
                  >
                    <td className="p-4">{index + 1}</td>

                    <td className="p-4 font-semibold text-slate-800">
                      {expense.title}
                    </td>

                    <td className="p-4">
                      <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                        {expense.category}
                      </span>
                    </td>

                    <td className="p-4 text-slate-600">
                      {expense.description || "-"}
                    </td>

                    <td className="p-4 font-bold text-blue-600">
                      ₹{expense.amount}
                    </td>

                    <td className="p-4">
                      {expense.billUrl ? (
                        <a
                          href={expense.billUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-green-600 font-semibold text-sm"
                        >
                          View Bill
                        </a>
                      ) : (
                        <span className="text-slate-400 text-sm">No Bill</span>
                      )}
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleEdit(expense)}
                          className="text-blue-600"
                          title="Edit"
                        >
                          <Edit size={19} />
                        </button>

                        <button
                          onClick={() => handleDelete(expense._id)}
                          className="text-red-600"
                          title="Delete"
                        >
                          <Trash2 size={19} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export default ExpenseList;
