const prisma = require("../prismaClient");

exports.createTask = (data) => {
  return prisma.task.create({ data });
};

exports.getAllTasks = () => {
  return prisma.task.findMany({
    orderBy: { createdAt: "desc" }
  });
};

exports.getTaskById = (id) => {
  return prisma.task.findUnique({
    where: { id: Number(id) }
  });
};

exports.updateTask = (id, data) => {
  return prisma.task.update({
    where: { id: Number(id) },
    data
  });
};

exports.deleteTask = (id) => {
  return prisma.task.delete({
    where: { id: Number(id) }
  });
};
