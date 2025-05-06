import { auth } from "@/lib/auth";
import { Button } from "@radix-ui/themes";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";

const IssuesPage = async () => {
  const session = await auth();
  if (!session) redirect("/signin");

  return (
    <>
      <Button>
        <Link href="/issues/new">New Issue</Link>
      </Button>
    </>
  );
};

export default IssuesPage;
