"use client";

import { Button, Callout, Text, TextField } from "@radix-ui/themes";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import dynamic from "next/dynamic";
import "easymde/dist/easymde.min.css";
import { redirect, useRouter } from "next/navigation";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import createIssueSchema from "@/app/validationSchema";
import { z } from "zod";
import ErrorMessage from "@/app/components/errorMessage";
import Spinner from "@/app/components/Spinner";
import { auth } from "@/lib/auth";
import Navbar from "@/app/components/Navbar";

type IssueForm = z.infer<typeof createIssueSchema>;

const SimpleMdeReact = dynamic(() => import("react-simplemde-editor"), {
  ssr: false,
});

const NewIssuePage = () => {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IssueForm>({
    resolver: zodResolver(createIssueSchema),
  });
  const [err, setErr] = useState("");
  const [spinner, setSpinner] = useState(false);

  const onSubmit = async (data: IssueForm) => {
    try {
      setSpinner(true);
      await axios.post("/api/issues", {
        title: data.title,
        description:
          data.description.trim() === "" ? undefined : data.description,
      });
      router.push("/issues");
    } catch (error) {
      setErr(`Failed to submit issue: ${error}`);
      setSpinner(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-xl p-5 border mx-auto border-blue-800 rounded-md">
        {err && (
          <Callout.Root color="red" className="mb-4">
            <Callout.Text>{err}</Callout.Text>
          </Callout.Root>
        )}
        <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
          <TextField.Root placeholder="Title" {...register("title")} />
          <ErrorMessage>{errors.title?.message}</ErrorMessage>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <SimpleMdeReact placeholder="Description" {...field} />
            )}
          />
          <ErrorMessage>{errors.description?.message}</ErrorMessage>
          <Button type="submit" disabled={spinner}>
            Submit New Issue
            {spinner && <Spinner />}
          </Button>
        </form>
      </div>
    </>
  );
};

export default NewIssuePage;
