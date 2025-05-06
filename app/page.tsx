"use client";
import { Button } from "@radix-ui/themes";
import Link from "next/link";
import React from "react";
import Navbar from "./components/Navbar";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const IssuesPage = () => {
  const { data: issues, error } = useSWR("/api/get_issues", fetcher);
  console.log(issues);
  return (
    <>
      <Navbar />
      {issues && issues.length > 0 ? (
        <ul>
          {issues.map((issue: any) => (
            <li key={issue.id}>{issue.title}</li>
          ))}
        </ul>
      ) : (
        <p>No issues found.</p>
      )}

      <Button>
        <Link href="/issues/new">New Issue</Link>
      </Button>
    </>
  );
};

export default IssuesPage;
