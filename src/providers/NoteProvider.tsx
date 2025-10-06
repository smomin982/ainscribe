"use client";

import { createContext, useState, useMemo, useCallback } from "react";

type NoteProviderContextType = {
  noteText: string;
  setNoteText: (noteText: string) => void;
};

export const NoteProviderContext = createContext<NoteProviderContextType>({
  noteText: "",
  setNoteText: () => {},
});

function NoteProvider({ children }: { children: React.ReactNode }) {
  const [noteText, setNoteText] = useState("");

  const contextValue = useMemo(
    () => ({
      noteText,
      setNoteText,
    }),
    [noteText]
  );

  return (
    <NoteProviderContext.Provider value={contextValue}>
      {children}
    </NoteProviderContext.Provider>
  );
}

export default NoteProvider;
