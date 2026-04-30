import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    Accept: "application/json",
    Authorization:
      "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2xvZ2luIiwiaWF0IjoxNzc3NTA5MDgxLCJleHAiOjE3Nzc1MTI2ODEsIm5iZiI6MTc3NzUwOTA4MSwianRpIjoiNXZMVkpVcm4xY0xUNmN2cCIsInN1YiI6IjEiLCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3In0.E_cc19AKOJ8v6SPGmfbD5n0SCCpK9n1XCKrn4PkDuHI",
  },
});

export default API;
