import { apiPath } from "@/const/apiPath";
import { handleApiError } from "../api/apiError";
import axiosInstance from "../api/axiosInstance";

export async function register(body: any) {
  try {
    const result = await axiosInstance.post(`${apiPath.auth.register}`, body);
    return result?.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function login(body: any) {
  try {
    const result = await axiosInstance.post(`${apiPath.auth.login}`, body);
    return result?.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function refreshAccessToken() {
  try {
    const result = await axiosInstance.post(`${apiPath.auth.refresh}`);
    return result?.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function userDetails(userId: string) {
  try {
    const result = await axiosInstance.get(
      `${apiPath.auth.userDetails}/${userId}`,
    );
    return result?.data;
  } catch (error) {
    handleApiError(error);
  }
}
