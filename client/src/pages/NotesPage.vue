<script setup>
import { onMounted } from 'vue';
import { useNotesStore } from '@/stores/notes';
import NoteCard from '@/components/NoteCard.vue';

const store = useNotesStore();

onMounted(() => {
  if (!store.notes.length) store.fetchNotes();
});
</script>

<template>
  <q-page class="pn-notes">
    <div class="pn-page">
      <div class="pn-notes__head">
        <h1 class="pn-notes__title">Meine Notizen</h1>
        <span v-if="store.count" class="pn-notes__count">{{ store.count }}</span>
        <q-space />
        <q-btn
          flat
          round
          dense
          icon="refresh"
          color="primary"
          :loading="store.loading"
          aria-label="Notizen neu laden"
          @click="store.fetchNotes()"
        >
          <q-tooltip>Neu laden</q-tooltip>
        </q-btn>
      </div>

      <q-banner v-if="store.error" rounded class="pn-notes__error q-mb-md">
        <template #avatar><q-icon name="error_outline" color="negative" /></template>
        {{ store.error }}
        <template #action>
          <q-btn flat no-caps color="primary" label="Erneut versuchen" @click="store.fetchNotes()" />
        </template>
      </q-banner>

      <div v-if="store.loading && !store.count" class="pn-grid">
        <q-card v-for="n in 4" :key="n" flat class="pn-skeleton">
          <q-skeleton width="84px" height="84px" style="border-radius: 10px" />
          <div class="col">
            <q-skeleton type="text" width="70%" />
            <q-skeleton type="text" width="45%" />
            <q-skeleton type="text" />
          </div>
        </q-card>
      </div>

      <div v-else-if="store.count" class="pn-grid">
        <NoteCard v-for="note in store.notes" :key="note.id" :note="note" />
      </div>

      <div v-else-if="!store.loading && !store.error" class="pn-empty">
        <q-icon name="sticky_note_2" size="48px" color="secondary" />
        <p>Noch keine Notizen vorhanden.</p>
      </div>
    </div>
  </q-page>
</template>

<style scoped lang="scss">
.pn-notes {
  padding: 16px max(16px, env(safe-area-inset-right)) 24px max(16px, env(safe-area-inset-left));
}
.pn-notes__head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.pn-notes__title {
  margin: 0;
  font-size: 28px;
  line-height: 34px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.pn-notes__count {
  padding: 0 9px;
  border-radius: 999px;
  font-size: 13px;
  line-height: 22px;
  font-weight: 600;
  color: var(--pn-secondary-label);
  background: var(--pn-separator);
}
.pn-notes__error {
  background: #fff;
}
.pn-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
.pn-skeleton {
  display: flex;
  gap: 12px;
  padding: 12px;
  border-radius: 14px;
}
.pn-empty {
  padding: 48px 16px;
  text-align: center;
  color: var(--pn-secondary-label);
}

// Querformat / breitere Displays: zwei bzw. drei Spalten, kompakterer Kopf
@media (min-width: 600px) {
  .pn-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (min-width: 1024px) {
  .pn-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (orientation: landscape) and (max-height: 500px) {
  .pn-notes {
    padding-top: 10px;
    padding-bottom: 12px;
  }
  .pn-notes__head {
    margin-bottom: 8px;
  }
  .pn-notes__title {
    font-size: 22px;
    line-height: 28px;
  }
}
</style>
