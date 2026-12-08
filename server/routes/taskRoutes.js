const express = require("express");
const router = express.Router();

const Task = require("../models/Task");
const authMiddleware = require("../middleware/authMiddleware");

// GET ALL TASKS
router.get("/", authMiddleware, async (req, res) => {
  try {
    const tasks = await Task.find({
      userId: req.user.id
    }).sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch tasks."
    });
  }
});

// CREATE TASK
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
      dueDate
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required."
      });
    }

    const validPriorities = ["High", "Medium", "Low"];

    const selectedPriority = priority || "Medium";

    if (!validPriorities.includes(selectedPriority)) {
      return res.status(400).json({
        message: "Invalid task priority."
      });
    }

    const task = await Task.create({
      userId: req.user.id,
      title: title.trim(),
      description: description || "",
      priority: selectedPriority,
      dueDate: dueDate || null
    });

    res.status(201).json({
      message: "Task created successfully!",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create task."
    });
  }
});

// UPDATE TASK
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const {
      title,
      description,
      priority,
      dueDate
    } = req.body;

    const validPriorities = ["High", "Medium", "Low"];

    if (title !== undefined && !title.trim()) {
      return res.status(400).json({
        message: "Task title cannot be empty."
      });
    }

    if (
      priority !== undefined &&
      !validPriorities.includes(priority)
    ) {
      return res.status(400).json({
        message: "Invalid task priority."
      });
    }

    const updateData = {};

    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description;
    if (priority !== undefined) updateData.priority = priority;
    if (dueDate !== undefined) updateData.dueDate = dueDate || null;

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id
      },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    res.json({
      message: "Task updated successfully!",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update task."
    });
  }
});

// UPDATE TASK STATUS
router.patch("/:id/status", authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["pending", "completed"].includes(status)) {
      return res.status(400).json({
        message: "Invalid task status."
      });
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id
      },
      { status },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    res.json({
      message: "Task status updated!",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update task status."
    });
  }
});

// DELETE TASK
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found."
      });
    }

    res.json({
      message: "Task deleted successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete task."
    });
  }
});

module.exports = router;
