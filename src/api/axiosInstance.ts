import axios from "axios";
import { getAccessToken, setTokens, clearTokens } from "../utils/tokenStorage";
import { Platform } from "react-native";

// 🔹 Detect backend base URL
const BASE_URL = " https://84ba68794d14.ngrok-free.app/api/v1"

// 🔹 Create axios instance
export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // ✅ allows cookies (httpOnly refresh token)
});

// 🔄 Request interceptor — attach access token
axiosInstance.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  console.log(">>>>>>>> token", token)
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 🔁 Response interceptor — auto-refresh token when expired
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // ⛔ If access token expired (401)
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Call refresh token endpoint
        const res = await axios.post(
          `${BASE_URL}/auth/refresh-token`,
          {},
          {
            withCredentials: true, // ✅ send httpOnly cookie
          }
        );

        console.log(">>>>>>refresh token", res.data)

        if (res.data.success) {
          const newAccessToken = res.data.accessToken;

          console.log(">>>>>>>>>newAccessToken",newAccessToken)

          // 🔐 Save the new access token (refresh token stays in cookie)
          await setTokens(newAccessToken);

          // 🪄 Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return axiosInstance(originalRequest);
        } else {
          console.log("❌ Refresh token API did not return access token.");
          await clearTokens();
          return Promise.reject(error);
        }
      } catch (refreshError: any) {
        console.log("⚠️ Refresh token failed:", refreshError);
        await clearTokens();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
