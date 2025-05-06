import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  const user = await auth();
  if (!user) {
    return NextResponse.json("unauthenticated", { status: 401 });
  }

  return NextResponse.json(user);
}
