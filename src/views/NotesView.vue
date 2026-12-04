<!--
  src/views/NotesView.vue — Module 6: Notes CRUD App (NoteBalls)

  Concepts demonstrated (from NoteBalls/src/views/ViewNotes.vue):
  1. Full CRUD with Pinia (`useNotesStore`)
  2. `onMounted()` auto-focusing the textarea via template ref
  3. Keyboard modifier `@keyup.enter.prevent` & disabled state `:disabled="!newNote.trim()"`
  4. Handling child-to-parent `@edit-note` event to switch between Add & Edit modes
-->
<template>
  <div>
    <ConceptHeader
      module-label="Module 6 — NoteBalls"
      title="Notes App (Pinia CRUD, defineEmits & Keyboard Modifiers)"
      description="Create, edit, and delete notes stored in Pinia. Then visit the Stats page to see Pinia getters compute live totals across routes."
      source-path="src/views/NotesView.vue"
      :concepts="[
        'Pinia CRUD Actions',
        'defineProps & defineEmits',
        '@keyup.enter',
        ':disabled binding',
        'onMounted() focus',
      ]"
    />

    <!-- Note Editor Card -->
    <div class="card mb-4 border-success border-2">
      <div class="card-body">
        <label for="noteTextarea" class="form-label fw-semibold">
          {{ editMode ? `Editing Note #${editId}` : "Add a New Note" }}
        </label>
        <textarea
          id="noteTextarea"
          ref="newNoteRef"
          v-model="newNote"
          class="form-control"
          placeholder="Write a note and press Enter or click Add..."
          rows="3"
          @keyup.enter.prevent="handleSubmit"
        ></textarea>

        <div class="d-flex justify-content-between align-items-center mt-2">
          <RouterLink to="/stats" class="btn btn-outline-info btn-sm">
            View Live Stats ({{ notesStore.totalNotesCount }} notes) &rarr;
          </RouterLink>

          <div class="d-flex gap-2">
            <button
              v-if="editMode"
              class="btn btn-outline-secondary btn-sm"
              @click="cancelEdit"
            >
              Cancel
            </button>
            <button
              class="btn btn-success btn-sm"
              @click="handleSubmit"
              :disabled="!newNote.trim()"
            >
              {{ editMode ? "Save Changes" : "Add Note" }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Notes List -->
    <div v-if="notesStore.notes.length === 0" class="alert alert-secondary">
      No notes yet! Add one above.
    </div>

    <NoteCard
      v-for="note in notesStore.notes"
      :key="note.id"
      :note="note"
      @edit-note="startEdit"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";
import ConceptHeader from "@/components/common/ConceptHeader.vue";
import NoteCard from "@/components/notes/NoteCard.vue";
import { useNotesStore } from "@/stores/useNotesStore";

const notesStore = useNotesStore();

const newNote = ref("");
const newNoteRef = ref(null);
const editMode = ref(false);
const editId = ref(null);

onMounted(() => {
  newNoteRef.value?.focus();
});

const handleSubmit = () => {
  if (!newNote.value.trim()) return;
  if (editMode.value) {
    saveNote();
  } else {
    addNote();
  }
};

const addNote = () => {
  notesStore.addNote(newNote.value);
  newNote.value = "";
  newNoteRef.value?.focus();
};

const startEdit = (id) => {
  const target = notesStore.notes.find((n) => n.id === id);
  if (!target) return;
  editMode.value = true;
  editId.value = id;
  newNote.value = target.content;
  newNoteRef.value?.focus();
};

const saveNote = () => {
  notesStore.editNote(editId.value, newNote.value);
  cancelEdit();
};

const cancelEdit = () => {
  editMode.value = false;
  editId.value = null;
  newNote.value = "";
  newNoteRef.value?.focus();
};
</script>
