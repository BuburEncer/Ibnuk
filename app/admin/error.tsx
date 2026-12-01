"use client";

// Oversized uploads are rejected before the action runs (Vercel 413, Next body limit), so the action's own error redirect never fires.
export default function AdminError() {
  return (
    <main className="subpage">
      <a className="back" href="/admin">
        Admin
      </a>
      <h1 className="title">Admin</h1>
      <p className="error" role="alert">
        Could not save. The upload may be too large: video max 4 MB, and image and video
        together under 4.5 MB.
      </p>
    </main>
  );
}
