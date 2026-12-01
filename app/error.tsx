"use client";

import { useEffect } from "react";
import Link from "next/link";

// Last resort for render errors nothing else caught; expected DB failures already show inline messages.
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="subpage">
      <Link className="back" href="/">
        Home
      </Link>
      <p className="title">500</p>
      <h1 className="subtitle">Something went wrong</h1>
      <p className="empty">
        This page could not be loaded.{" "}
        <button type="button" onClick={() => reset()}>
          Try again
        </button>{" "}
        or go back <Link href="/">home</Link>.
      </p>
    </main>
  );
}
