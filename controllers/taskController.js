const Task = require("../models/taskModel");

// Fields a client is allowed to set. Picking only these stops people from
// sending things like { "_id": ..., "createdAt": ... } in the body.
const ALLOWED_FIELDS = ["title", "description", "status", "priority", "dueDate"];

const pickAllowedFields = (body) =>
  ALLOWED_FIELDS.reduce((acc, field) => {
    if (body[field] !== undefined) acc[field] = body[field];
    return acc;
  }, {});

// Escape regex special characters so a search like "a+b(" cannot break the query.
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Express 4 does not catch errors thrown inside async functions by itself.
 * This wrapper forwards any rejected promise to next(), i.e. to errorHandler.
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// ---------------------------------------------------------------------------
// POST /api/tasks  -> create a task
// ---------------------------------------------------------------------------
const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create(pickAllowedFields(req.body));
  res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: task,
  });
});

// ---------------------------------------------------------------------------
// GET /api/tasks  -> list tasks with optional filter / search / sort / paging
// Query params: status, priority, search, sort, overdue, page, limit
// ---------------------------------------------------------------------------
const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, search, sort, overdue, page, limit } = req.query;

  // Build the MongoDB filter object step by step.
  const filter = {};
 if (status) filter.status = status;
if (priority) filter.priority = priority;
if (search) filter.title = { $regex: escapeRegex(search), $options: "i" };

if (overdue === "true") {
  filter.dueDate = { $lt: new Date() };

  filter.status = status
    ? { $eq: status, $ne: "Completed" }
    : { $ne: "Completed" };
}

  // Map friendly sort names to MongoDB sort objects (-1 = descending).
  const sortOptions = {
    latest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    dueDate: { dueDate: 1 }, // earliest deadline first (tasks without a date come first)
  };
  const sortBy = sortOptions[sort] || sortOptions.latest;

  // Bonus: pagination. skip = how many documents to jump over.
  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const pageSize = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
  const skip = (pageNumber - 1) * pageSize;

  const [tasks, total] = await Promise.all([
    Task.find(filter).sort(sortBy).skip(skip).limit(pageSize),
    Task.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    message: tasks.length ? "Tasks retrieved successfully" : "No tasks found",
    count: tasks.length,
    total,
    page: pageNumber,
    totalPages: Math.ceil(total / pageSize),
    data: tasks,
  });
});

// ---------------------------------------------------------------------------
// GET /api/tasks/stats  -> counts per status
// ---------------------------------------------------------------------------
const getTaskStats = asyncHandler(async (req, res) => {
  // Aggregation pipeline: group tasks by status and count each group.
  const grouped = await Task.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);

  const counts = Object.fromEntries(grouped.map((g) => [g._id, g.count]));

  const stats = {
    total: grouped.reduce((sum, g) => sum + g.count, 0),
    pending: counts["Pending"] || 0,
    inProgress: counts["In Progress"] || 0,
    completed: counts["Completed"] || 0,
  };

  res.status(200).json({
    success: true,
    message: "Task summary retrieved successfully",
    data: stats,
  });
});

// ---------------------------------------------------------------------------
// GET /api/tasks/:id  -> one task
// ---------------------------------------------------------------------------
const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    message: "Task retrieved successfully",
    data: task,
  });
});

// ---------------------------------------------------------------------------
// PATCH /api/tasks/:id  -> partial update
// ---------------------------------------------------------------------------
const updateTask = asyncHandler(async (req, res) => {
  const updates = pickAllowedFields(req.body);

  if (Object.keys(updates).length === 0) {
    const error = new Error(
      `Provide at least one field to update: ${ALLOWED_FIELDS.join(", ")}`
    );
    error.statusCode = 400;
    throw error;
  }

  const task = await Task.findByIdAndUpdate(req.params.id, updates, {
    new: true, // return the updated document, not the old one
    runValidators: true, // IMPORTANT: updates skip schema validation unless you ask for it
  });

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    message: "Task updated successfully",
    data: task,
  });
});

// ---------------------------------------------------------------------------
// DELETE /api/tasks/:id
// ---------------------------------------------------------------------------
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    const error = new Error("Task not found");
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    message: "Task deleted successfully",
    data: task,
  });
});

module.exports = {
  createTask,
  getTasks,
  getTaskStats,
  getTaskById,
  updateTask,
  deleteTask,
};
