import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

// Used until a resume has been uploaded from the admin page, or if the database is unreachable.
const FALLBACK_PDF = "/Prathmesh_Gumal_Resume.pdf";
const DOWNLOAD_NAME = "Prathmesh_Gumal_Resume.pdf";

export async function GET(request: Request) {
  try {
    const [latest] = await db()<{ data: Buffer }[]>`
      SELECT data FROM resumes ORDER BY uploaded_at DESC, id DESC LIMIT 1
    `;
    if (latest) {
      return new NextResponse(new Uint8Array(latest.data), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${DOWNLOAD_NAME}"`,
          "Cache-Control": "no-store",
        },
      });
    }
  } catch (err) {
    console.error("Could not load the uploaded resume, serving the bundled one", err);
  }
  return NextResponse.redirect(new URL(FALLBACK_PDF, request.url));
}
