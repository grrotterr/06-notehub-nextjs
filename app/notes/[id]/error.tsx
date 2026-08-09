"use client";

interface NoteDetailsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function NoteDetailsError({
  error,
  reset,
}: NoteDetailsErrorProps) {
  console.error(error);

  return (
    <div>
      <h2>Something went wrong while loading this note.</h2>
      <p>{error.message}</p>

      <button type="button" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}