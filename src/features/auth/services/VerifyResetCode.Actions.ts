"use server";

import { apiClient } from "@/services/apiClient";
import { isAxiosError } from "axios";

type verifyResetCodeReturn = {
  success: boolean;
  message: string;
};

export async function verifyResetCode(
  OTP: string,
): Promise<verifyResetCodeReturn> {
  try {
    const response = await apiClient.request({
      url: "/auth/verifyResetCode",
      method: "POST",
      data: { resetCode: OTP },
    });
    return {
      success: true,
      message: "OTP is verified",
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
