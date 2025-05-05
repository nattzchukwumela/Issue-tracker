import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
  password: z
    .string()
    .min(8)
    .regex(/[0-9]/, "Must include a number")
    .regex(/[^A-Za-z0-9]/, "Must include a special character")
    .max(64)
    .regex(/A-Z/, "Must include uppercase letter")
    .regex(/a-z/, "Must include lowercase letter"),
});

export { schema };
