const { z } = require("zod");

exports.taskSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(3),
  completed: z.boolean().optional()
});
