"use server";

import { schema } from "./schema";
import db from "../prisma/client";
import { redirect } from "next/navigation";

const signUp = async (formData: FormData) => {
  const email = formData.get("email");
  const password = formData.get("password");

  const validatedData = schema.parse({ email, password });

  await db.user.create({
    data: {
      email: validatedData.email.toLocaleLowerCase(),
      password: validatedData.password,
    },
  });

  // ✅ Redirect here
  redirect("/sign-in");
};

export { signUp };
