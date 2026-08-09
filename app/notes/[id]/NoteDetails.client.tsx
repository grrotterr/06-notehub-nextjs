"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

import { fetchNoteById } from "@/lib/api";

import css from "./NoteDetails.module.css";

export default function NoteDetailsClient() {
  const { id } = useParams<{ id: string }>();

  const {
    data: note,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError || !note) {
    return <p>Something went wrong. Note not found.</p>;
  }

  return (
    <main className={css.container}>
      <article className={css.note}>
        <h1 className={css.title}>{note.title}</h1>

        <p className={css.content}>{note.content}</p>

        <div className={css.info}>
          <p>
            <strong>Tag:</strong> {note.tag}
          </p>

          <p>
            <strong>Created:</strong>{" "}
            {new Date(note.createdAt).toLocaleString()}
          </p>

          <p>
            <strong>Updated:</strong>{" "}
            {new Date(note.updatedAt).toLocaleString()}
          </p>
        </div>
      </article>
    </main>
  );
}