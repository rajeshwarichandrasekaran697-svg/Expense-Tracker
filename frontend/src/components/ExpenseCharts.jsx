import { useSelector } from "react-redux";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function ExpenseCharts() {
  const { expenses } = useSelector((state) => state.expenses);

  // Category-wise Expense Data
  const categoryData = expenses.reduce((result, expense) => {
    const existingCategory = result.find(
      (item) => item.name === expense.category,
    );

    if (existingCategory) {
      existingCategory.amount += Number(expense.amount);
    } else {
      result.push({
        name: expense.category,
        amount: Number(expense.amount),
      });
    }

    return result;
  }, []);

  // Monthly Expense Data
  const monthlyData = expenses
    .reduce((result, expense) => {
      const date = new Date(expense.createdAt);

      const month = date.toLocaleString("en-IN", {
        month: "short",
        year: "numeric",
      });

      const existingMonth = result.find((item) => item.month === month);

      if (existingMonth) {
        existingMonth.amount += Number(expense.amount);
      } else {
        result.push({
          month,
          amount: Number(expense.amount),
          date: date.getTime(),
        });
      }

      return result;
    }, [])
    .sort((a, b) => a.date - b.date);

  const COLORS = [
    "#3B82F6",
    "#22C55E",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#EC4899",
    "#14B8A6",
    "#64748B",
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mt-8">
      <h2 className="text-xl font-bold text-slate-800 mb-5">
        Category-wise Expenses
      </h2>

      {categoryData.length === 0 ? (
        <p className="text-slate-500 text-center py-10">
          No expense data available.
        </p>
      ) : (
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="amount"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip formatter={(value) => `₹${value}`} />

              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default ExpenseCharts;
