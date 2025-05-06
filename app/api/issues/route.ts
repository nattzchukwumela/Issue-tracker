import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/client";
import createIssueSchema from "@/app/validationSchema";
import { auth } from "@/lib/auth";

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

export async function POST(request: NextRequest) {
  // Using type assertion or optional chaining to handle the auth() response
  const session = (await auth()) as Session | null;

  // Add null check for session
  if (!session) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const owner: string = session.user.email;
  const body = await request.json();
  const validation = createIssueSchema.safeParse(body);

  if (!validation.success)
    return NextResponse.json(validation.error.errors, { status: 400 });

  const newIssue = await prisma.issue.create({
    data: {
      title: body.title,
      description: body.description,
      owner: owner,
    },
  });

  return NextResponse.json(newIssue, { status: 201 });
}
