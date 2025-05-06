import { auth } from "@/lib/auth";
import prisma from "@/prisma/client";
import { NextResponse } from "next/server";

type SessionUser = {
  id: string;
  name: string;
  email: string;
  password: string;
  emailVerified: string | null;
  image: string | null;
  createdAt: string;
  updatedAt: string;
};

type Session = {
  user: SessionUser;
  id: string;
  sessionToken: string;
  userId: string;
  expires: string;
  createdAt: string;
  updatedAt: string;
};

export async function GET() {
  const session = (await auth()) as Session | null;

  if (!session || !session.user?.email) {
    return NextResponse.json({ error: "unauthorised" }, { status: 401 });
  }

  const email = session.user.email;

  const issues = await prisma.issue.findMany({
    where: {
      owner: email,
    },
  });

  return NextResponse.json(issues);
}
