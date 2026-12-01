import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="subpage">
      <Link className="back" href="/">
        Home
      </Link>
      {/* Big number for the eye; the heading carries the meaning for screen readers. */}
      <p className="title">404</p>
      <h1 className="subtitle">Page not found</h1>
      <p className="empty">
        This page does not exist or has moved. Go back <Link href="/">home</Link> or see the{" "}
        <Link href="/projects">projects</Link>.
      </p>
    </main>
  );
}
