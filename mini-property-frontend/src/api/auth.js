
import API from "./api.js";

// Register user
export const registerUser = (userData) => API.post("/user/register", userData);

// Login user
export const loginUser = (userData) => API.post("/user/login", userData);
