import axios from "axios";

const api = axios.create({
  baseURL: "https://mock.apidog.com/m1/1418294-1430768-default",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
