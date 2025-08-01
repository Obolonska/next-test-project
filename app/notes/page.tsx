import NoteList from "@/components/NoteList/NoteList";
import { getNotes } from "@/lib/api";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Notes Page",
};

const Notes = async () => {
  const response = await getNotes();

  return (
    <section>
      <h1>Notes List</h1>
      {response?.notes?.length > 0 && <NoteList notes={response.notes} />}
    </section>
  );
};

export default Notes;
