import { Button } from "@radix-ui/themes";
import Link from "next/link";
import React from "react";
import Navbar from "./components/Navbar";

const IssuesPage = () => {
  return (
    <>
      <Navbar />
      <Button>
        <Link href="/issues/new">New Issue</Link>
      </Button>
    </>
  );
};

export default IssuesPage;
