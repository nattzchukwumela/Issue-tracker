import Navbar from "@/app/components/Navbar";
import { useRouter } from "next/router";
import React from "react";

const viewNote = () => {
  const router = useRouter();
  const id = router.query.id;

  return (
    <>
      <Navbar />
      <p>{id}</p>
    </>
  );
};

export default viewNote;
