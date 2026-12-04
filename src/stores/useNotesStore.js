/**
 * src/stores/useNotesStore.js — Pinia CRUD Store (NoteBalls Module)
 *
 * Demonstrates full Create, Read, Update, Delete (CRUD) operations inside Pinia,
 * plus array-based getters (`totalNotesCount`, `totalCharacters`) consumed on
 * a separate route (`/stats`).
 */
import { defineStore } from "pinia";

export const useNotesStore = defineStore("storeNotes", {
  // STATE: Pre-populated with helpful starter notes so the tutorial is ready immediately
  state: () => ({
    notes: [
      {
        id: 1,
        content:
          "Pinia stores hold global state! Try editing or deleting me, then visit the Stats page to see getters update live.",
      },
      {
        id: 2,
        content:
          "Props pass data DOWN to child components (NoteCard), while $emit sends events UP to the parent (NotesView).",
      },
    ],
  }),

  // ACTIONS: CRUD methods
  actions: {
    // CREATE: add a new note to the top of the list (`unshift`)
    addNote(newNoteContent) {
      const trimmed = newNoteContent.trim();
      if (!trimmed) return;

      // Generate a unique numeric ID safely even after deletions
      const nextId =
        this.notes.length > 0
          ? Math.max(...this.notes.map((n) => n.id)) + 1
          : 1;

      this.notes.unshift({
        id: nextId,
        content: trimmed,
      });
    },

    // UPDATE: find note by `id` and update its `content`
    editNote(id, updatedContent) {
      const note = this.notes.find((note) => note.id === id);
      if (note) {
        note.content = updatedContent.trim();
      }
    },

    // DELETE: filter out the note matching `id`
    deleteNote(id) {
      this.notes = this.notes.filter((note) => note.id !== id);
    },
  },

  // GETTERS: derived statistics used in StatsView.vue
  getters: {
    totalNotesCount: (state) => {
      return state.notes.length;
    },

    totalCharacters: (state) => {
      return state.notes.reduce((acc, note) => acc + note.content.length, 0);
    },
  },
});
