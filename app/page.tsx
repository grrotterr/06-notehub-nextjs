import css from "./Home.module.css";

export default function Home() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Welcome to NoteHub</h1>

        <p className={css.description}>
          NoteHub is a simple application for creating, searching, and
          managing your notes.
        </p>

        <p className={css.description}>
          Use the Notes page to browse your notes, search by keyword, create
          new notes, and view detailed information about each note.
        </p>
      </div>
    </main>
  );
}