const taskService = require("../services/taskService");
const { taskSchema } = require("../validators/taskValidator");


exports.create = async (req, res) => {
  try {
    const data = taskSchema.parse(req.body);
    const task = await taskService.createTask(req.body);
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  const tasks = await taskService.getAllTasks();
  res.json(tasks);
};

exports.getOne = async (req, res) => {
  const task = await taskService.getTaskById(req.params.id);
  if (!task) return res.status(404).json({ error: "Not found" });
  res.json(task);
};

exports.update = async (req, res) => {
  try {
    const data = taskSchema.partial().parse(req.body);
    const task = await taskService.updateTask(req.params.id, req.body);
    res.json(task);
  } catch (err) {
    res.status(400).json({ error: err.errors || err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    await taskService.deleteTask(req.params.id);
    res.json({ success: true });
  } catch {
    res.status(404).json({ error: "Not found" });
  }
};
