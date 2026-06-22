"use client";
import axios from "axios";
import { AuthResponse, SignupResponse, AuthError } from "@/lib/types";
import { loginUserServer, signupUserServer, logoutUserServer } from "./authServiceServer";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const loginUser = async (
  email: string,
  password: string
): Promise<AuthResponse | AuthError> => {

  return await loginUserServer(email, password);
};

export const signupUser = async (
  name: string,
  email: string,
  password: string
): Promise<SignupResponse | AuthError> => {

  return await signupUserServer(name, email, password);
};

export const logoutUser = async () => {

  return await logoutUserServer();
};