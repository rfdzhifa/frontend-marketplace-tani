import { httpClient } from "../../../services/httpClient";

export async function register(payload) {
  const response = await httpClient.post("/auth/register", {
    name: payload.name,
    email: payload.email,
    phone: payload.phone,
    password: payload.password,
    role: payload.role,
  });
  return response.data;
}

export async function login(payload) {
  const response = await httpClient.post("/auth/login", {
    email: payload.email,
    password: payload.password,
  });
  return response.data;
}

export async function getProfile() {
  const response = await httpClient.get("/auth/profile");
  return response.data;
}

export async function updateProfile(payload) {
  const response = await httpClient.put("/auth/profile", {
    name: payload.name,
    phone: payload.phone,
  });
  return response.data;
}

export async function verifyOtp(payload) {
  const response = await httpClient.post("/auth/verify-otp", {
    email: payload.email,
    otp: payload.otp,
  });
  return response.data;
}

export async function resendOtp(payload) {
  const response = await httpClient.post("/auth/resend-otp", {
    email: payload.email,
    purpose: payload.purpose || "EMAIL_VERIFICATION",
  });
  return response.data;
}

export async function forgotPassword(payload) {
  const response = await httpClient.post("/auth/forgot-password", {
    email: payload.email,
  });
  return response.data;
}

export async function resetPassword(payload) {
  const response = await httpClient.post("/auth/reset-password", {
    email: payload.email,
    otp: payload.otp,
    newPassword: payload.newPassword,
  });
  return response.data;
}
