// The site is wide on the home page; this section keeps a narrow, easy-to-read column.
export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-2xl">{children}</div>;
}
