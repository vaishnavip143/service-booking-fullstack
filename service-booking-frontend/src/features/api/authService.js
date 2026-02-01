import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/auth",
});

export const loginService = async (data) => {
  const res = await API.post("/login", data);
  localStorage.setItem("token", res.data.token);
  return res.data;
};

export const registerService = async (data) => {
  const res = await API.post("/register", data);
  return res.data;
};
