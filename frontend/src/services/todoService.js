import axios from "axios";

const API_URL = "http://localhost:8080/api/todos";

// Get all tasks
export const getTodos = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Add a task
export const addTodo = async (title) => {
  const response = await axios.post(API_URL, {
    title: title,
  });

  return response.data;
};

// Update a task
export const updateTodo = async (id, todo) => {
  const response = await axios.put(`${API_URL}/${id}`, todo);

  return response.data;
};

// Delete a task
export const deleteTodo = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
