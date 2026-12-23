import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addExpense } from "../features/expenses/expenseSlice";
import { FileImage, FileText, X } from "lucide-react";

function AddExpense() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [description, setDescription] = useState("");
  const [bill, setBill] = useState(null);
  const [preview, setPreview] = useState("");

  const dispatch = useDispatch();

  const { isLoading, isError, message } = useSelector(
    (state) => state.expenses,
  );

  const handleBillChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    setBill(selectedFile);

    if (selectedFile.type.startsWith("image/")) {
      setPreview(URL.createObjectURL(selectedFile));
    } else {
      setPreview("");
    }
  };

  const removeBill = () => {
    setBill(null);
    setPreview("");

    const fileInput = document.getElementById("billUpload");
    if (fileInput) fileInput.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);
    formData.append("amount", Number(amount));
    formData.append("category", category);
    formData.append("description", description);

    if (bill) {
      formData.append("bill", bill);
    }

    const result = await dispatch(addExpense(formData));

    if (addExpense.fulfilled.match(result)) {
      setTitle("");
      setAmount("");
      setCategory("Food");
      setDescription("");
      setBill(null);
      setPreview("");

      const fileInput = document.getElementById("billUpload");
      if (fileInput) fileInput.value = "";

      alert("Expense added successfully!");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-bold text-slate-800 mb-5">Add New Expense</h2>

      {isError && <p className="text-red-600 text-sm mb-4">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full border rounded-lg p-3"
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0.01"
          step="0.01"
          required
          className="w-full border rounded-lg p-3"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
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

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Upload Bill (Optional)
          </label>

          <input
            id="billUpload"
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            onChange={handleBillChange}
            className="w-full border rounded-lg p-3 text-sm"
          />

          {bill && (
            <div className="mt-3 flex items-center gap-3 border rounded-lg p-3 bg-slate-50 max-w-sm">
              {preview ? (
                <img
                  src={preview}
                  alt="Bill preview"
                  className="w-16 h-16 object-cover rounded-md border"
                />
              ) : (
                <div className="w-16 h-16 flex items-center justify-center bg-red-50 rounded-md">
                  <FileText size={30} className="text-red-600" />
                </div>
              )}

              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-700 truncate">
                  {bill.name}
                </p>
                <p className="text-xs text-slate-500">
                  {(bill.size / 1024).toFixed(1)} KB
                </p>
              </div>

              <button
                type="button"
                onClick={removeBill}
                className="text-red-500 hover:text-red-700"
                title="Remove file"
              >
                <X size={20} />
              </button>
            </div>
          )}
        </div>

        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded-lg p-3"
          rows="3"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold p-3 rounded-lg"
        >
          {isLoading ? "Adding..." : "Add Expense"}
        </button>
      </form>
    </div>
  );
}

export default AddExpense;
