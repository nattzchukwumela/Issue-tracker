"use client";
import { capitalizeWords } from "@/util/capitalize";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

function UserProfile() {
  const { data: user, error } = useSWR("/api/user", fetcher);
  console.log(user);
  if (error) return <span className="text-red-500">Error</span>;
  if (!user) return <span className="text-gray-400">Loading...</span>;

  if (user === "unauthenticated") {
    return <span className="text-gray-500">Not logged in</span>;
  }

  return (
    <span className="ml-auto font-medium">
      Hello, {capitalizeWords(user?.user?.name)}
    </span>
  );
}

export default UserProfile;
