// create a centralized axios client and helper function for backend
import axios from "axios";

// Declare the base URL
const Base_URL = "http://127.0.0.1:8000/";

// Create an axios instance for accessing APIs
export const api = axios.create({
  baseURL: Base_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

// ===================== Interceptors =====================
// Attach token automatically if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    // Standard JWT auth header
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ===================== Auth =====================
// Register a new user
// Payload: { username, password, group_name }
export const signupUser = async (payload) => {
  const res = await api.post("/auth/signup", payload);
  return res.data;
};

// Login with username + password
// Backend expects form-encoded data: { username, password }
export const loginUser = async (payload) => {
  const form = new URLSearchParams();
  form.append("username", payload.username);
  form.append("password", payload.password);

  const res = await api.post("/auth/token", form, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });

  // Save token for future requests
  localStorage.setItem("token", res.data.access_token);
  return res.data;
};

// Logout: clear token
export const logoutUser = () => {
  localStorage.removeItem("token");
};

// ===================== Employees CRUD =====================

// Fetch all employees
export const fetchEmployees = async () => {
  const res = await api.get("/employees");
  return res.data;
};

// Fetch single employee by ID
export const fetchEmployeeById = async (id) => {
  const res = await api.get(`/employees/${id}`);
  return res.data;
};

// Create new employee
export const createEmployee = async (payload) => {
  const res = await api.post("/employees", payload);
  return res.data;
};

// Update employee by ID
export const updateEmployee = async (id, payload) => {
  const res = await api.put(`/employees/${id}`, payload);
  return res.data;
};

// Delete employee by ID
export const deleteEmployee = async (id) => {
  const res = await api.delete(`/employees/${id}`);
  return res.data;
};

// ===================== Departments =====================

// Fetch all departments
export const fetchDepartments = async () => {
  const res = await api.get("/departments");
  return res.data;
};
