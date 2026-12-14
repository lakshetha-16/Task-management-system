const express = require("express");
const {
  createTask,
  getTasks,
  getTaskStats,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const validateObjectId = require("../middleware/validateObjectId");

const router = express.Router();

router.route("/").post(createTask).get(getTasks);

// IMPORTANT: "/stats" must be declared BEFORE "/:id".
// Otherwise Express treats the word "stats" as an :id value.
router.get("/stats", getTaskStats);

router
  .route("/:id")
  .get(validateObjectId, getTaskById)
  .patch(validateObjectId, updateTask)
  .delete(validateObjectId, deleteTask);

module.exports = router;
