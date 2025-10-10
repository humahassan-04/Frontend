//use a separete  file for api methode so incase if we need to use them easily in diffrent components (reuse) 
//eaisly cahnge the logic in one place 

import axios from "axios";

const API_BASE_URL = "http://192.168.20.160:8000/api"; //url where the backend is most likely running and  may be change according to django settings 
// Function to handle user login
export const loginUser = async (credentials) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, credentials);
    return response.data; // Assume backend returns { token, user, etc. } just for right now
  } catch (error) {
    throw new Error(error.response?.data?.message || "Login failed");
  }
};
