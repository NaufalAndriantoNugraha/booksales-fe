import axios from "axios";

export const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    Accept: "application/json",
    Authorization:
      "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2xvZ2luIiwiaWF0IjoxNzc3OTY5ODU5LCJleHAiOjE3Nzc5NzM0NTksIm5iZiI6MTc3Nzk2OTg1OSwianRpIjoiS1RESnNtUkRMRkZ1TDNLSyIsInN1YiI6IjEiLCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3In0.6KUMy_Z2paA_ia4MPb6u0IAQ7N00KrKoQpfgXBV9qpU",
  },
});

export const PUBLIC_API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    Accept: "application/json",
  },
});

export const STORAGE = `http://127.0.0.1:8000/storage`;
export default API;
