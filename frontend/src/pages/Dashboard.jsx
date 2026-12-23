import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Wallet, User, LogOut } from "lucide-react";
import { logout } from "../features/auth/authSlice";
import AddExpense from "../components/AddExpense";
import ExpenseList from "../components/ExpenseList";
import ExpenseCharts from "../components/ExpenseCharts";
function Dashboard() {
  const { user, isLoading } = useSelector((state) => state.auth);
  const { expenses, totalAmount } = useSelector((state) => state.expenses);
  const totalTransactions = expenses.length;

  const highestExpense =
    expenses.length > 0
      ? Math.max(...expenses.map((expense) => Number(expense.amount)))
      : 0;

  const averageExpense =
    totalTransactions > 0 ? totalAmount / totalTransactions : 0;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <Wallet size={35} className="text-blue-600" />
            <h1 className="text-3xl font-bold text-slate-800">
              Expense Tracker
            </h1>
          </div>

          <button
            onClick={handleLogout}
            disabled={isLoading}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-lg disabled:opacity-50"
          >
            <LogOut size={18} />
            {isLoading ? "Logging out..." : "Logout"}
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-8">
          <div className="flex items-center gap-3 mb-4">
            <User size={28} className="text-blue-600" />
            <h2 className="text-2xl font-bold text-slate-800">
              Welcome, {user?.name || "User"}!
            </h2>
          </div>
          <div className="mt-8">
            <AddExpense />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            <div className="bg-blue-50 p-5 rounded-xl shadow-sm">
              <h3 className="text-sm text-slate-500 font-medium">
                Total Expenses
              </h3>
              <p className="text-2xl font-bold text-blue-600 mt-2">
                ₹{totalAmount}
              </p>
            </div>

            <div className="bg-green-50 p-5 rounded-xl shadow-sm">
              <h3 className="text-sm text-slate-500 font-medium">
                Total Transactions
              </h3>
              <p className="text-2xl font-bold text-green-600 mt-2">
                {totalTransactions}
              </p>
            </div>

            <div className="bg-orange-50 p-5 rounded-xl shadow-sm">
              <h3 className="text-sm text-slate-500 font-medium">
                Highest Expense
              </h3>
              <p className="text-2xl font-bold text-orange-600 mt-2">
                ₹{highestExpense}
              </p>
            </div>

            <div className="bg-purple-50 p-5 rounded-xl shadow-sm">
              <h3 className="text-sm text-slate-500 font-medium">
                Average Expense
              </h3>
              <p className="text-2xl font-bold text-purple-600 mt-2">
                ₹{averageExpense.toFixed(2)}
              </p>
            </div>
          </div>
          <div className="mt-8">
            <ExpenseCharts />
          </div>
          <div className="" mt-8>
            <ExpenseList />
          </div>
          <p className="text-slate-500">
            {user?.email || "No email available"}
          </p>

          <p className="mt-5 text-green-600 font-medium">
            You are successfully logged in!
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
