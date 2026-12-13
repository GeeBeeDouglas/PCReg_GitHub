import axios from "axios";
const API_URL = "/api"; 
class LoginService {
  login(credentials) {
    return axios.post(`${API_URL}/login`, credentials);
  }
  //need to add method***************************
  register(studentData) {
    return axios.post(`${API_URL}/register`, studentData);
  }
}
export default new LoginService();




/*
import http from "../http-common.js";

class LoginService {
  login(data) {
    return http.post("/login", data);
  }
}

export default new LoginService();
*/