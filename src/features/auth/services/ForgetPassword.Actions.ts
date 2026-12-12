"use server";

import z from "zod";
import { emailSchema, emailValue } from "../schemas/EmailSchema";
import { apiClient } from "@/services/apiClient";
import { isAxiosError } from "axios";

type forgetPasswordValues =
  | {
      success: true;
      message: string;
      data?: any;
    }
  | {
      success: false;
      message: string;
      fieldErrors?: Partial<Record<keyof emailValue, string[]>>;
    };

export async function forgetPassword(
  values: emailValue,
): Promise<forgetPasswordValues> {
  const { data, success, error } = z.safeParse(emailSchema, values);
  if (!success) {
    const { fieldErrors, formErrors } = z.flattenError(error);
    return {
      success: false,
      message: formErrors[0] || "something went error",
      fieldErrors,
    };
  }

  try {
    const response = await apiClient.request({
      url: "/auth/forgotPasswords",
      method: "POST",
      data: data,
    });
    return {
      success: true,
      message: "verified sucessfully",
      data: response.data,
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
