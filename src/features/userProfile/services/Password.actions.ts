"use server";

import z from "zod";
import { passwordSchema, passwordValues } from "../schema/PasswordSchema";
import { getToken } from "@/app/(auth)/auth/auth.Actions";
import { apiClient } from "@/services/apiClient";
import { isAxiosError } from "axios";

type changePasswordReturn = {
  success: boolean;
  message?: string;
  fieldErrors?: Partial<Record<keyof passwordValues, string[]>>;
};

export const changePassword = async (
  values: passwordValues,
): Promise<changePasswordReturn> => {
  const { success, error } = z.safeParse(passwordSchema, values);
  if (!success) {
    const { fieldErrors, formErrors } = z.flattenError(error);
    return {
      success: false,
      message: formErrors[0] || "fix errors",
      fieldErrors,
    };
  }
  const token = await getToken();
  if (!token) {
    return {
      success: false,
      message: "Not Authorized",
    };
  }
  try {
    const response = await apiClient.request({
      url: "/users/changeMyPassword",
      method: "PUT",
      headers: {
        token,
      },
      data: values,
    });

    return {
      success: true,
    };
  } catch (error) {
    if (isAxiosError(error)) {
      
      return {
        success: false,
        message: error.response?.data.errors.msg,
      };
    }

    return {
      success: false,
      message: "Something went error",
    };
  }
};
