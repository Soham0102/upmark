import axios from "axios";

const API = axios.create({
  baseURL: "https://upmark-1.onrender.com/api"
});

export default API;
