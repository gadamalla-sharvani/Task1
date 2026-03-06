import axios from "axios";

const API_URL = "https://localhost:7005/api/Employee";
const DEPT_API_URL = "https://localhost:7005/api/Department";

// Configure axios instance
const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getEmployees = () => {
  return axios.get(API_URL);
};

export const getDepartments = () => {
  return axios.get(DEPT_API_URL);
};

export const addEmployee = (employee) => {
  return axios.post(API_URL, employee, {
    headers: {
      'Content-Type': 'application/json'
    }
  });
};

export const updateEmployee = (id, employee) => {
  return axios.put(`${API_URL}/${id}`, employee, {
    headers: {
      'Content-Type': 'application/json'
    }
  });
};

export const deleteEmployee = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};