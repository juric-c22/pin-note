<script setup>
import { onMounted } from 'vue';

const version = __APP_VERSION__;

onMounted(() => {
  console.log('Christian Juric');
});
</script>

<template>
  <q-page class="pn-impressum">
    <div class="pn-page">
      <q-card flat class="pn-impressum__card">
        <div class="pn-impressum__head">
          <img src="/logo.svg" alt="PinNote Logo" width="64" height="64" />
          <div>
            <h1 class="pn-impressum__title">Impressum</h1>
            <div class="text-secondary-label">PinNote · Version {{ version }}</div>
          </div>
        </div>

        <q-list class="pn-impressum__list">
          <q-item>
            <q-item-section avatar><q-icon name="person" color="primary" /></q-item-section>
            <q-item-section>
              <q-item-label caption>Implementiert von</q-item-label>
              <q-item-label class="pn-impressum__value">Christian Juric</q-item-label>
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section avatar><q-icon name="school" color="primary" /></q-item-section>
            <q-item-section>
              <q-item-label caption>Schule</q-item-label>
              <q-item-label class="pn-impressum__value">© HTL Wien West, 2026</q-item-label>
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section avatar><q-icon name="sticky_note_2" color="primary" /></q-item-section>
            <q-item-section>
              <q-item-label caption>Über die App</q-item-label>
              <q-item-label class="pn-impressum__value">
                Notizen, die wissen, wo sie hingehören: Notizen mit Ort, Foto und Spracheingabe.
              </q-item-label>
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section avatar><q-icon name="text_fields" color="primary" /></q-item-section>
            <q-item-section>
              <q-item-label caption>Schrift und Icons</q-item-label>
              <q-item-label class="pn-impressum__value">
                Inter (SIL Open Font License 1.1) · Material Icons (Apache License 2.0)
              </q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card>
    </div>
  </q-page>
</template>

<style scoped lang="scss">
.pn-impressum {
  padding: 16px max(16px, env(safe-area-inset-right)) 24px max(16px, env(safe-area-inset-left));
}
.pn-impressum__card {
  max-width: 640px;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}
.pn-impressum__head {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 16px 12px;
}
.pn-impressum__head img {
  flex: none;
  border-radius: 14px;
}
.pn-impressum__title {
  margin: 0;
  font-size: 28px;
  line-height: 34px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.pn-impressum__list .q-item {
  padding-top: 10px;
  padding-bottom: 10px;
  border-top: 1px solid var(--pn-separator);
}
.pn-impressum__value {
  font-size: 16px;
  line-height: 22px;
}
</style>
