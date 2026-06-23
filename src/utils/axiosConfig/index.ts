import axios from "axios";
import config from "../config";
import authInterceptor from "./interceptors/authInterceptor";
import serverErrorHandler from "./interceptors/serverErrorHandler";
import successHandler from "./interceptors/successHandler";

const instance = axios.create({
  baseURL: config.API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

instance.interceptors.request.use(authInterceptor, (error) => error);
instance.interceptors.response.use(successHandler, (error) =>
  serverErrorHandler(error)
);

export default instance;
