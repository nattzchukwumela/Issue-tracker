import { z } from "zod";

const schema = z.object({
  name: z.string().min(2).max(255),
  email: z.string().email(),
  password: z.string().min(1),
});

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export { schema, signInSchema };

// .regex(/[0-9]/, "Must include a number")
// .regex(/[^A-Za-z0-9]/, "Must include a special character")
// .max(64)
// .regex(/A-Z/, "Must include uppercase letter")
// .regex(/a-z/, "Must include lowercase letter"),
