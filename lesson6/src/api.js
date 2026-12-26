import axios from "axios";

const API = "http://localhost:3001/todos";

export async function getTodos() {
  const response = await axios.get(API);
  return response.data;
}

export async function getTodo(id) {
  const response = await axios.get(`${API}/${id}`);
  return response.data;
}

export async function createTodo(todo) {
  const response = await axios.post(API, todo);
  return response.data;
}

export async function updateTodo(id, todo) {
  const response = await axios.put(`${API}/${id}`, todo);
  return response.data;
}

export async function changeCompleted(id, completed) {
  const response = await axios.patch(`${API}/${id}`, { completed });
  return response.data;
}

export async function deleteTodo(id) {
  const response = await axios.delete(`${API}/${id}`);
  return response.data;
}
