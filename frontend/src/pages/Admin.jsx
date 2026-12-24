import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { Users, Wallet, LogOut } from "lucide-react";
import { logout } from "../features/auth/authSlice";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Fetch Admin Data
  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [usersResponse, expensesResponse] = await Promise.all([
          API.get("/admin/users"),
          API.get("/admin/expenses"),
        ]);

        setUsers(usersResponse.data.users || []);
        setExpenses(expensesResponse.data.expenses || []);
      } catch (error) {
        setError(error.response?.data?.message || "Unable to load admin data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  // Logout
  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      navigate("/login", { replace: true });
    } catch (error) {
      console.log("Logout failed:", error);
    }
  };

  // Calculate Total Expenses
  const totalAmount = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0,
  );

  if (isLoading) {
    return (
      <p className="text-center mt-10 text-slate-600">
        Loading admin dashboard...
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Admin Dashboard</h1>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <p className="bg-red-100 text-red-600 p-4 rounded-lg mb-5">{error}</p>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-3">
              <Users className="text-blue-600" size={30} />
              <div>
                <p className="text-slate-500">Total Users</p>
                <h2 className="text-2xl font-bold">{users.length}</h2>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-3">
              <Wallet className="text-green-600" size={30} />
              <div>
                <p className="text-slate-500">Total Expenses</p>
                <h2 className="text-2xl font-bold">₹{totalAmount}</h2>
              </div>
            </div>
          </div>
        </div>

        {/* Registered Users Table */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <h2 className="text-xl font-bold mb-5">Registered Users</h2>

          <div className="overflow-x-auto">
            <table className="w-full table-fixed text-left">
              <colgroup>
                <col className="w-[25%]" />
                <col className="w-[50%]" />
                <col className="w-[25%]" />
              </colgroup>

              <thead className="bg-slate-100">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3 text-center">Email</th>
                  <th className="p-3">Role</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-b">
                    <td className="p-3">{user.name}</td>
                    <td className="p-3 text-center break-all">{user.email}</td>
                    <td className="p-3">{user.role}</td>
                  </tr>
                ))}

                {users.length === 0 && (
                  <tr>
                    <td colSpan="3" className="p-4 text-center text-slate-500">
                      No registered users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* All User Expenses Table */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold mb-5">All User Expenses</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-3">Title</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">User</th>
                </tr>
              </thead>

              <tbody>
                {expenses.map((expense) => (
                  <tr key={expense._id} className="border-b">
                    <td className="p-3">{expense.title}</td>
                    <td className="p-3">{expense.category}</td>
                    <td className="p-3">₹{expense.amount}</td>
                    <td className="p-3">{expense.userId?.name || "Unknown"}</td>
                  </tr>
                ))}

                {expenses.length === 0 && (
                  <tr>
                    <td colSpan="4" className="p-4 text-center text-slate-500">
                      No expenses found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
