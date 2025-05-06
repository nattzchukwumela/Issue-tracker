import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import db from "../prisma/client"; // Ensure '../prisma/client' correctly exports your PrismaClient instance
import { PrismaAdapter } from "@auth/prisma-adapter";
import { schema } from "./schema"; // Assuming this is your Zod schema import
// Removed: import { v4 as uuid } from "uuid";
// Removed: import { encode as defaultEncode } from "next-auth/jwt";

// Ensure 'db' is a properly initialized PrismaClient instance
if (!db) {
  console.error("Prisma client ('db') is not initialized!");
  // Handle error appropriately, maybe throw or exit
}

const adapter = PrismaAdapter(db);

export const { auth, handlers, signIn } = NextAuth({
  adapter: adapter, // Use the Prisma adapter
  providers: [
    GitHub, // Make sure GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET are in .env
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        console.log("Authorizing credentials:", credentials);
        try {
          // Validate credentials using Zod schema
          const validatedCredentials = schema.parse(credentials);

          // !! SECURITY WARNING: Storing and comparing plain text passwords is highly insecure !!
          // !! You should hash passwords on registration and compare hashes here using bcrypt or similar !!
          const user = await db.user.findFirst({
            where: {
              email: validatedCredentials.email,
              // password: validatedCredentials.password, // <-- DO NOT compare plain text passwords
            },
          });

          // Example using bcrypt (assuming password was hashed on registration):
          // import bcrypt from 'bcrypt';
          // if (user && await bcrypt.compare(validatedCredentials.password, user.passwordHash)) {
          //   console.log("User found and password matches:", user.email);
          //   // Return user object WITHOUT the password hash
          //   const { passwordHash, ...userWithoutPassword } = user;
          //   return userWithoutPassword;
          // }

          // Temporary check for plain text password (HIGHLY INSECURE)
          if (user && user.password === validatedCredentials.password) {
            console.log("User found (plain text match):", user.email);
            // Ensure the returned user object structure matches Prisma schema / NextAuth expectations
            // DO NOT return the password field
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword;
          }

          console.log(
            "Invalid credentials or user not found for:",
            validatedCredentials.email,
          );
          return null; // Use null for failed auth, NextAuth handles it appropriately
        } catch (error) {
          if (error.name === "ZodError") {
            console.error("Credential validation failed:", error.errors);
          } else {
            console.error("Error during authorization:", error);
          }
          // Throwing an error here will also signal failure
          // throw new Error("Invalid Credentials.");
          return null; // Returning null is often preferred over throwing inside authorize
        }
      },
    }),
  ],
  session: {
    strategy: "database", // <--- Explicitly use database sessions
  },
  // Removed custom callbacks.jwt
  // Removed custom jwt.encode
  // Add debug: true for development troubleshooting
  debug: process.env.NODE_ENV === "development",
  // Add a secret (required for JWT generation even with database sessions, and for CSRF protection)
  secret: process.env.AUTH_SECRET, // Make sure AUTH_SECRET is set in your .env
});
