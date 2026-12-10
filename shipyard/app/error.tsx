"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="status">
      <p>Something went wrong loading this page.</p>
      <button className="status-btn" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}