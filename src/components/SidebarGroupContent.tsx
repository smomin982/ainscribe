"use client";

import { Note } from "@prisma/client";
import {
  SidebarGroupContent as SidebarGroupContentShadCN,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { SearchIcon } from "lucide-react";
import { Input } from "./ui/input";
import { useEffect, useMemo, useState } from "react";
import Fuse from "fuse.js";
import SelectNoteButton from "./SelectNoteButton";
import DeleteNoteButton from "./DeleteNoteButton";

type Props = {
  notes: Note[];
};

function SidebarGroupContent({ notes }: Props) {
  const [searchText, setSearchText] = useState("");
  const [localNotes, setLocalNotes] = useState(notes);

  useEffect(() => {
    setLocalNotes(notes);
  }, [notes]);

  const fuse = useMemo(() => {
    return new Fuse(localNotes, {
      keys: ["text"],
      threshold: 0.3,
      includeScore: true,
      minMatchCharLength: 2,
    });
  }, [localNotes]);

  const filteredNotes = useMemo(() => {
    return searchText.trim()
      ? fuse.search(searchText).map((result) => result.item)
      : localNotes;
  }, [searchText, fuse, localNotes]);

  const deleteNoteLocally = (noteId: string) => {
    setLocalNotes((prevNotes) =>
      prevNotes.filter((note) => note.id !== noteId),
    );
  };

  return (
    <SidebarGroupContentShadCN>
      <div className="relative flex items-center mb-2">
        <SearchIcon className="absolute left-3 size-4 text-muted-foreground" />
        <Input
          className="bg-muted pl-9 h-10 transition-all focus:ring-2 focus:ring-ring"
          placeholder="Search your notes..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          aria-label="Search notes"
        />
      </div>

      <SidebarMenu className="mt-4 space-y-1">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((note) => (
            <SidebarMenuItem key={note.id} className="group/item transition-all">
              <SelectNoteButton note={note} />

              <DeleteNoteButton
                noteId={note.id}
                deleteNoteLocally={deleteNoteLocally}
              />
            </SidebarMenuItem>
          ))
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            {searchText ? "No matching notes found" : "No notes yet"}
          </p>
        )}
      </SidebarMenu>
    </SidebarGroupContentShadCN>
  );
}

export default SidebarGroupContent;
