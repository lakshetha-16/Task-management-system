const mongoose = require("mongoose");

// Allowed values live in one place so the schema and filters stay consistent.
const STATUSES = ["Pending", "In Progress", "Completed"];
const PRIORITIES = ["Low", "Medium", "High"];

/**
 * A Schema describes the shape of a document in the "tasks" collection.
 * MongoDB itself is schemaless; Mongoose adds structure + validation on top.
 */
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true, // "  Study  " -> "Study"
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    status: {
      type: String,
      enum: {
        values: STATUSES,
        message: "Status must be one of: Pending, In Progress, Completed",
      },
      default: "Pending",
    },
    priority: {
      type: String,
      enum: {
        values: PRIORITIES,
        message: "Priority must be one of: Low, Medium, High",
      },
      default: "Medium",
    },
    dueDate: {
      type: Date, // optional: no "required"
    },
  },
  {
    // Automatically adds and maintains createdAt and updatedAt.
    timestamps: true,
  }
);

// Index on title speeds up search; index on status/priority speeds up filters.
taskSchema.index({ status: 1, priority: 1 });

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;
module.exports.STATUSES = STATUSES;
module.exports.PRIORITIES = PRIORITIES;
