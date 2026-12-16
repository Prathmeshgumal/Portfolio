"use client";

import { Loader2 } from "lucide-react";
import { useActionState } from "react";
import { uploadResume, type UploadResumeState } from "@/app/actions/admin";
import { Button } from "@/components/ui/button";

export default function UploadForm() {
  const [state, action, pending] = useActionState<UploadResumeState, FormData>(
    uploadResume,
    null
  );

  return (
    <form action={action} className="flex flex-col gap-4 rounded-2xl border p-6">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="resume" className="text-sm font-medium">
          New resume (PDF, up to 2 MB)
        </label>
        <input
          id="resume"
          name="resume"
          type="file"
          accept="application/pdf,.pdf"
          required
          className="text-sm file:mr-3 file:rounded-md file:border file:border-input file:bg-background file:px-3 file:py-1.5 file:text-sm file:font-medium"
        />
      </div>
      {state && "error" in state && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
      {state && "ok" in state && (
        <p role="status" className="text-sm text-emerald-600">
          {state.ok}
        </p>
      )}
      <Button type="submit" disabled={pending} className="h-10 w-fit px-6">
        {pending ? <Loader2 className="size-4 animate-spin" aria-label="Uploading" /> : "Upload"}
      </Button>
    </form>
  );
}
