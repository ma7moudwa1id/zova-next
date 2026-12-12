import z from "zod";

export const passwordSchema = z
  .object({
    currentPassword: z
      .string()
      .nonempty({ error: "password is required" })
      .regex(/[a-z]/, {
        error: "Password must contain at least one lowercase letter",
      })
      .regex(/[A-Z]/, {
        error: "Password must contain at least one uppercase letter",
      })
      .regex(/[0-9]/, { error: "Password must contain at least one number" })
      .regex(/[!@#$%^&_*]/, {
        error: "Password must contain at least one special character",
      }),
    password: z
      .string()
      .nonempty({ error: "password is required" })
      .regex(/[a-z]/, {
        error: "Password must contain at least one lowercase letter",
      })
      .regex(/[A-Z]/, {
        error: "Password must contain at least one uppercase letter",
      })
      .regex(/[0-9]/, { error: "Password must contain at least one number" })
      .regex(/[!@#$%^&_*]/, {
        error: "Password must contain at least one special character",
      }),
    rePassword: z.string().nonempty({ error: "confirm password is required" }),
  })
  .refine(
    (value) => {
      if (value.password === value.rePassword) {
        return true;
      }
    },
    {
      error: "Confirm password must match your password",
      path: ["rePassword"],
    },
  );

  export type passwordValues =z.infer<typeof passwordSchema>