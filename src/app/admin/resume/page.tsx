import type { Metadata } from "next";
import { logout } from "@/app/actions/admin";
import { AdminNav } from "@/components/admin-nav";
import { Button } from "@/components/ui/button";
import { db, type ResumeInfo } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import UploadForm from "./upload-form";

export const metadata: Metadata = {
  title: "Resume",
  robots: { index: false, follow: false },
};

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

function formatSize(bytes: number) {
  return bytes < 1024 * 1024
    ? `${Math.round(bytes / 1024)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function ResumeAdminPage() {
  await requireAdmin();

  const versions = await db()<ResumeInfo[]>`
    SELECT id, file_name, size_bytes, uploaded_at
    FROM resumes
    ORDER BY uploaded_at DESC, id DESC
  `;
  const [current, ...older] = versions;

  return (
    <main className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <AdminNav current="/admin/resume" />
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Resume</h1>
            <p className="text-sm text-muted-foreground">
              The &ldquo;Download resume&rdquo; button serves the newest upload.
            </p>
          </div>
        </div>
        <form action={logout}>
          <Button variant="outline" size="sm" type="submit">
            Log out
          </Button>
        </form>
      </div>

      <section className="rounded-xl border p-4 text-sm">
        {current ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-semibold">{current.file_name}</p>
              <p className="text-muted-foreground">
                {formatSize(current.size_bytes)} · uploaded{" "}
                {dateFormat.format(current.uploaded_at)}
              </p>
            </div>
            <a href="/resume" className="underline hover:text-foreground">
              Download current
            </a>
          </div>
        ) : (
          <p className="text-muted-foreground">
            Nothing uploaded yet. The site serves the PDF bundled with the code.
          </p>
        )}
      </section>

      <UploadForm />

      {older.length > 0 && (
        <section className="flex flex-col gap-2 text-sm">
          <h2 className="font-medium">Earlier versions</h2>
          <ul className="flex flex-col gap-1 text-muted-foreground">
            {older.map((v) => (
              <li key={v.id}>
                {v.file_name} · {formatSize(v.size_bytes)} ·{" "}
                {dateFormat.format(v.uploaded_at)}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
