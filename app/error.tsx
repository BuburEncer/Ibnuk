"use client";

import { startTransition, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Last resort for render errors nothing else caught; expected DB failures already show inline messages.
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter();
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
        {/* reset() alone re-renders the cached server payload; refresh refetches it so a server error can recover. */}
        <button
          type="button"
          onClick={() =>
            startTransition(() => {
              router.refresh();
              reset();
            })
          }
        >
          Try again
        </button>{" "}
        or go back <Link href="/">home</Link>.
      </p>
    </main>
  );
}
