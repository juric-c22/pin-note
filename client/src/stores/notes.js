import { defineStore } from 'pinia';

// Pinia-Store für die Notizliste. Die Daten kommen vom eigenen REST-Server (/api/notes).
// Offline beantwortet der Service Worker die Anfrage aus dem Cache (NetworkFirst).
export const useNotesStore = defineStore('notes', {
  state: () => ({
    notes: [],
    loading: false,
    error: null,
    loadedAt: null,
  }),

  getters: {
    count: (state) => state.notes.length,
    pendingCount: (state) => state.notes.filter((n) => n.syncStatus === 'pending').length,
  },

  actions: {
    async fetchNotes() {
      this.loading = true;
      this.error = null;
      try {
        const res = await fetch('/api/notes');
        if (!res.ok) throw new Error(`Server antwortet mit ${res.status}`);
        this.notes = await res.json();
        this.loadedAt = new Date();
      } catch (err) {
        this.error = 'Notizen konnten nicht geladen werden.';
        console.error('[PinNote] fetchNotes:', err);
      } finally {
        this.loading = false;
      }
    },
  },
});
