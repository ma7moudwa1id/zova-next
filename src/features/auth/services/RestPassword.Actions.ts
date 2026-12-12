"use server";

import { apiClient } from "@/services/apiClient";
import { isAxiosError } from "axios";

type resetPasswordReturn = {
  success: boolean;
  message: string;
};

export async function resetPassword(
  password: string,
  email: string,
): Promise<resetPasswordReturn> {
  try {
    const response = await apiClient.request({
      url: "/auth/resetPassword",
      method: "PUT",
      data: {
        email,
        newPassword: password,
      },
    });
    return {
      success: true,
      message: "Reset Password Successfully",
    };
  } catch (error) {
    if (isAxiosError(error)) {
      return {
        success: false,
        message: error.response?.data.message,
      };
    }
    return {
      success: false,
      message: "something went error",
    };
  }
}
