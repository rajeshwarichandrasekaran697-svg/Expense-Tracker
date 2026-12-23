import Expense from "../models/Expense.js";
import uploadToCloudinary from "../utils/uploadToCloudinary.js";

export const addExpense = async (req, res) => {
  try {
    const { title, amount, category, description } = req.body;

    if (!title || amount === undefined || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, amount and category are required.",
      });
    }

    let billUrl = "";
    let billPublicId = "";

    if (req.file) {
      const uploadedFile = await uploadToCloudinary(
        req.file.buffer,
        "expense-tracker/bills",
      );

      billUrl = uploadedFile.secure_url;
      billPublicId = uploadedFile.public_id;
    }

    const expense = await Expense.create({
      userId: req.user._id,
      title,
      amount,
      category,
      description,
      billUrl,
      billPublicId,
    });

    res.status(201).json({
      success: true,
      message: "Expense added successfully.",
      expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getExpenses = async (req, res) => {
  try {
    const { search, category, page = 1, limit = 5 } = req.query;

    const filter = {
      userId: req.user._id,
    };

    // Search by expense title
    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    // Filter by category
    if (category) {
      filter.category = category;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const totalExpenses = await Expense.countDocuments(filter);

    const totalAmount = await Expense.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    const expenses = await Expense.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      count: expenses.length,
      totalExpenses,
      currentPage: Number(page),
      totalPages: Math.ceil(totalExpenses / Number(limit)),
      expenses,
      totalAmount: totalAmount[0]?.total || 0,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Expense
export const updateExpense = async (req, res) => {
  try {
    const { title, amount, category, description } = req.body;

    const expense = await Expense.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found.",
      });
    }

    if (title !== undefined) expense.title = title;
    if (amount !== undefined) expense.amount = amount;
    if (category !== undefined) expense.category = category;
    if (description !== undefined) expense.description = description;

    await expense.save();

    res.status(200).json({
      success: true,
      message: "Expense updated successfully.",
      expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Expense
export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Expense deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
