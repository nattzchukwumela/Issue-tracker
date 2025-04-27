"use client";

import { Button, Callout, TextField } from "@radix-ui/themes";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import dynamic from "next/dynamic";
import "easymde/dist/easymde.min.css";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface IssueForm {
  title: string;
  description: string;
}

const SimpleMdeReact = dynamic(() => import("react-simplemde-editor"), {
  ssr: false,
});

const NewIssuePage = () => {
  const router = useRouter();
  const { register, control, handleSubmit } = useForm<IssueForm>();
  const [err, setErr] = useState("");
  const onSubmit = async (data: IssueForm) => {
    try {
      await axios.post("/api/issues", {
        title: data.title,
        description:
          data.description.trim() === "" ? undefined : data.description,
      });
      router.push("/issues");
    } catch (error) {
      setErr(`Failed to submit issue: ${error}`);
    }
  };

  return (
    <div className="max-w-xl p-5 border mx-auto border-blue-800 rounded-md">
      {err && (
        <Callout.Root color="red" className="mb-4">
          <Callout.Text>{err}</Callout.Text>
        </Callout.Root>
      )}
      <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
        <TextField.Root placeholder="Title" {...register("title")} />

        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <SimpleMdeReact placeholder="Description" {...field} />
          )}
        />

        <Button type="submit">Submit New Issue</Button>
      </form>
    </div>
  );
};

export default NewIssuePage;
