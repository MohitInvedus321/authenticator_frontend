import { apiPath } from "@/const/apiPath";
import axios from "axios";

// 1. Create your main API instance
const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SERVER_URL, // Replace with your API base URL
  timeout: 10000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// In-memory variable to store your 15-minute short-lived Access JWT
let accessToken: null | undefined = null;

// Variables to handle simultaneous 401 race conditions
let isRefreshing = false;
let failedQueue: any = [];

// Helper function to process the queued requests once the token refreshes
const processQueue = (error: any, token = null) => {
  failedQueue.forEach((prom: any) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// ==========================================
// REQUEST INTERCEPTOR
// Inject the short-lived JWT into every call
// ==========================================
axiosInstance.interceptors.request.use(
  (config) => {
    // if (accessToken) {
    //   config.headers["Authorization"] = `Bearer ${accessToken}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// ==========================================
// RESPONSE INTERCEPTOR
// Intercept 401s, refresh token, and retry
// ==========================================
axiosInstance.interceptors.response.use(
  (response) => {
    // Return response directly if everything is fine (2xx codes)
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Check if error is 401 and that we haven't already retried this specific request
    if (error.response?.status === 401 && !originalRequest._retry) {
      // If a refresh is already in progress, queue this request
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => {
            // originalRequest.headers["Authorization"] = `Bearer ${token}`;
            return axiosInstance(originalRequest); // Retry the original request with the new token
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      // Mark this request so we don't end up in an infinite 401 loop if refresh fails
      originalRequest._retry = true;
      isRefreshing = true;

      return new Promise((resolve, reject) => {
        // Request a new access token from your Auth server.
        // withCredentials ensures the secure HttpOnly Refresh cookie is automatically sent.
        axios
          .post(
            `${process.env.NEXT_PUBLIC_SERVER_URL}${apiPath.auth.refresh}`,
            {},
            { withCredentials: true },
          )
          .then(({ data }) => {
            // Extract the new 15-minute Access JWT from the JSON body
            accessToken = data.accessToken;

            // Update authorization header for the current failing request
            // originalRequest.headers["Authorization"] = `Bearer ${accessToken}`;

            // Unblock and execute all other simultaneous requests waiting in the queue
            processQueue(null, accessToken);

            // Retry the original request that kicked off this loop
            resolve(axiosInstance(originalRequest));
          })
          .catch((err) => {
            // If the refresh token is also expired or invalid, fail everything in queue
            processQueue(err, null);

            // Clear the invalid token from memory
            accessToken = null;

            // Redirect the user to log in again (or dispatch a logout event to your global state)
            window.location.href = "/";

            reject(err);
          })
          .finally(() => {
            isRefreshing = false;
          });
      });
    }

    // For all other errors (403, 404, 500 etc.), pass them straight through to your app components
    return Promise.reject(error);
  },
);

export default axiosInstance;
