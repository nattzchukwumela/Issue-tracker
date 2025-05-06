"use server";

import { schema } from "./schema";
import db from "../prisma/client";
import { redirect } from "next/navigation";

const signUp = async (formData: FormData) => {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");

  const validatedData = schema.parse({ name, email, password });

  await db.user.create({
    data: {
      name: validatedData.name.toLowerCase(),
      email: validatedData.email.toLocaleLowerCase(),
      password: validatedData.password,
    },
  });

  // ✅ Redirect here
  redirect("/sign-in");
};

export { signUp };
