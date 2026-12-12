import z from "zod";

export const emailSchema = z.object({
  email: z.email("Invalid Email").nonempty("Email is required"),
});
export type emailValue = z.infer<typeof emailSchema>;
