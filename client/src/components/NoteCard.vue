<script setup>
import { computed } from 'vue';
import { formatDate, formatDateTime, shortPlace, plainText } from '@/utils/format';

const props = defineProps({
  note: { type: Object, required: true },
});

const photo = computed(() => props.note.attachments?.find((a) => a.type === 'image' && a.url));
const placeholderIcon = computed(() => (props.note.source === 'voice' ? 'mic' : 'sticky_note_2'));
const place = computed(() => shortPlace(props.note.location?.address));
const snippet = computed(() => plainText(props.note.content));
const pending = computed(() => props.note.syncStatus === 'pending');
</script>

<template>
  <q-card flat class="pn-card">
    <div class="pn-card__thumb">
      <q-img
        v-if="photo"
        :src="photo.url"
        :alt="`Foto zur Notiz ${note.title}`"
        :ratio="1"
        fit="cover"
        loading="lazy"
        spinner-color="primary"
      />
      <div v-else class="pn-card__placeholder">
        <q-icon :name="placeholderIcon" size="32px" />
      </div>
    </div>

    <div class="pn-card__body">
      <div class="pn-card__title ellipsis">{{ note.title }}</div>

      <div class="pn-card__place ellipsis">
        <q-icon name="place" size="16px" class="pn-card__pin" />
        {{ place }}
      </div>

      <div class="pn-card__snippet">{{ snippet }}</div>

      <div class="pn-card__footer">
        <div class="pn-card__tags">
          <span v-for="tag in note.tags" :key="tag" class="pn-tag">#{{ tag }}</span>
        </div>
        <span class="pn-card__date">
          {{ formatDate(note.updatedAt) }}
          <q-tooltip>Zuletzt geändert: {{ formatDateTime(note.updatedAt) }}</q-tooltip>
        </span>
        <q-icon
          :name="pending ? 'cloud_upload' : 'cloud_done'"
          :color="pending ? 'warning' : 'positive'"
          size="18px"
          :aria-label="pending ? 'Noch nicht synchronisiert' : 'Synchronisiert'"
        >
          <q-tooltip>{{ pending ? 'Wird synchronisiert, sobald du online bist' : 'Mit dem Server synchronisiert' }}</q-tooltip>
        </q-icon>
      </div>
    </div>
  </q-card>
</template>

<style scoped lang="scss">
.pn-card {
  display: flex;
  gap: 12px;
  padding: 12px;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  min-width: 0;
}
.pn-card__thumb {
  flex: none;
  width: 84px;
  height: 84px;
  border-radius: 10px;
  overflow: hidden;
  background: var(--pn-grouped-bg);
}
.pn-card__placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: $secondary;
  background: linear-gradient(180deg, #eaf6fe, #dcebff);
}
.pn-card__body {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.pn-card__title {
  font-size: 17px;
  line-height: 22px;
  font-weight: 600;
}
.pn-card__place {
  font-size: 13px;
  line-height: 18px;
  color: var(--pn-secondary-label);
}
.pn-card__pin {
  color: #ff3b30;
  margin: -2px 0 0 -2px;
}
.pn-card__snippet {
  font-size: 14px;
  line-height: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.pn-card__footer {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
  min-width: 0;
}
.pn-card__tags {
  display: flex;
  gap: 6px;
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
}
.pn-tag {
  flex: none;
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
  color: $accent;
  background: #efeffc;
}
.pn-card__date {
  flex: none;
  font-size: 12px;
  color: var(--pn-secondary-label);
}
</style>
