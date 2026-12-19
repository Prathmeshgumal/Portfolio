/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import { DATA } from "@/data/resume";
import Markdown from "react-markdown";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
      onError={() => setImageError(true)}
    />
  );
}

export default function WorkSection() {
  return (
    <div className="flex flex-col">
      {DATA.work.map((work) => (
        <div
          key={`${work.company}-${work.title}`}
          className="flex flex-col gap-4 border-t py-6 md:flex-row md:gap-12"
        >
          <div className="flex items-start gap-x-3 md:w-72 md:flex-none">
            <LogoImage src={work.logoUrl} alt={work.company} />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <a
                href={work.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold leading-tight hover:underline underline-offset-4"
              >
                {work.company}
              </a>
              <div className="font-sans text-sm text-muted-foreground">
                {work.title}
              </div>
              <div className="font-mono text-xs tabular-nums text-muted-foreground">
                {work.start} - {work.end ?? "Present"}
              </div>
            </div>
          </div>
          <div className="min-w-0 flex-1 text-sm text-muted-foreground md:pl-0 pl-13">
            <div className="prose prose-sm max-w-[760px] text-muted-foreground dark:prose-invert prose-p:my-1 prose-ul:my-1 prose-li:my-0.5 md:text-[15px]">
              <Markdown>{work.description}</Markdown>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
