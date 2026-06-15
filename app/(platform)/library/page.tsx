import { listApprovedNotes } from "@/lib/data/notes";
import { LibraryClient } from "@/components/library/library-client";

export const metadata = { title: "Notes library" };

export default async function LibraryPage() {
  const notes = await listApprovedNotes();
  return <LibraryClient notes={notes} />;
}
