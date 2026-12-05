import api from "./api";

const taskService = {
  async getAll() {
    const { data } = await api.get("/tasks");
    return data;
  },
  async create(task) {
    const { data } = await api.post("/tasks", task);
    return data;
  },
  async updateStatus(id, status) {
    const { data } = await api.patch(`/tasks/${id}`, { status });
    return data;
  },
  async remove(id) {
    await api.delete(`/tasks/${id}`);
  },
};

export default taskService;
