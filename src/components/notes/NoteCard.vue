<!--
  src/components/notes/NoteCard.vue — Single Note Item Card

  Concepts demonstrated (from NoteBalls/src/components/Notes/Note.vue):
  1. `defineProps()` receiving the `note` object from `NotesView.vue`
  2. `defineEmits(['edit-note'])` notifying the parent when Edit is clicked
  3. Calling Pinia store action `notesStore.deleteNote(note.id)` directly
-->
<template>
  <div class="card mb-3 border-warning shadow-sm">
    <div class="card-body">
      <p class="card-text mb-2">{{ note.content }}</p>
      <p class="text-end text-body-secondary small mb-0">
        {{ note.content.length }} characters
      </p>
    </div>

    <div class="card-footer d-flex gap-2">
      <button
        @click="emit('edit-note', note.id)"
        class="btn btn-primary btn-sm flex-fill"
      >
        Edit
      </button>
      <button
        @click="notesStore.deleteNote(note.id)"
        class="btn btn-danger btn-sm flex-fill"
      >
        Delete
      </button>
    </div>
  </div>
</template>

<script setup>
import { useNotesStore } from "@/stores/useNotesStore";

const notesStore = useNotesStore();

defineProps({
  note: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["edit-note"]);
</script>
