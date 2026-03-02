import { z } from "zod";

export const signupSchema = z.object({
  fullName: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Must be at least 8 characters"),

  sex: z.enum(["Male", "Female"]),
  weight: z.coerce.number().min(50, "Min weight is 50 lbs").max(600, "Max weight is 600 lbs"),
  targetWeight: z.coerce.number().min(50, "Min weight is 50 lbs").max(600, "Max weight is 600 lbs"),
  foods: z.array(z.string()).min(1, "Please select at least one food"),
  rice: z.enum(["Less rice", "More rice"]),
  eatVeggies: z.enum(["Yes", "No"]),
  veggies: z.array(z.string()).optional(),
}).superRefine((data, ctx) => {
  if (data.weight && data.targetWeight) {
    if (Math.abs(data.weight - data.targetWeight) > 200) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Target weight gap cannot be more than 200 lbs",
        path: ["targetWeight"],
      });
    }
  }
  if (data.eatVeggies === "Yes" && (!data.veggies || data.veggies.length === 0)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Please select at least one vegetable",
      path: ["veggies"],
    });
  }
});

export type SignupFormData = z.infer<typeof signupSchema>;
