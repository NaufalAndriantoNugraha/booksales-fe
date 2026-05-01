import axios from "axios";

export const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    Accept: "application/json",
    Authorization:
      "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vMTI3LjAuMC4xOjgwMDAvYXBpL2xvZ2luIiwiaWF0IjoxNzc3NjAwNzQ3LCJleHAiOjE3Nzc2MDQzNDcsIm5iZiI6MTc3NzYwMDc0NywianRpIjoiMHNDcXdkekFTdnBiOFhYeSIsInN1YiI6IjEiLCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3In0.2hjoRpTSuKttwjmMBUdp3_u1EhnVBSwfWmIa9MoUlqg",
  },
});

export const STORAGE = `http://127.0.0.1:8000/storage`;

export default API;
