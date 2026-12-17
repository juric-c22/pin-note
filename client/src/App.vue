<script setup>
import { useQuasar } from 'quasar';
import { useRegisterSW } from 'virtual:pwa-register/vue';

const $q = useQuasar();

// Service Worker registrieren (vite-plugin-pwa / Workbox), Updates per Hinweis anbieten
const { needRefresh, updateServiceWorker } = useRegisterSW({
  onRegisteredSW(swUrl, registration) {
    console.log(`[PinNote] Service Worker wurde registriert: ${swUrl} (Scope: ${registration?.scope})`);
  },
  onOfflineReady() {
    console.log('[PinNote] App-Hülle ist im Cache, die App startet jetzt auch offline.');
    $q.notify({ message: 'PinNote ist jetzt auch offline verfügbar.', icon: 'offline_pin', color: 'dark', timeout: 2500 });
  },
  onRegisterError(error) {
    console.error('[PinNote] Service Worker konnte nicht registriert werden:', error);
  },
});

function later() {
  needRefresh.value = false;
}
</script>

<template>
  <router-view />

  <transition name="pn-slide">
    <div v-if="needRefresh" class="pn-update" role="status">
      <q-icon name="system_update" size="22px" class="q-mr-sm" />
      <span class="pn-update__text">Eine neue Version von PinNote ist bereit.</span>
      <div class="pn-update__actions">
        <q-btn flat no-caps color="white" label="Später" @click="later" />
        <q-btn unelevated no-caps color="white" text-color="primary" label="Jetzt aktualisieren" @click="updateServiceWorker()" />
      </div>
    </div>
  </transition>
</template>

<style scoped lang="scss">
.pn-update {
  position: fixed;
  left: 12px;
  right: 12px;
  bottom: calc(12px + env(safe-area-inset-bottom));
  z-index: 3000;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  max-width: 560px;
  margin: 0 auto;
  padding: 10px 12px 10px 16px;
  border-radius: 14px;
  background: #1d1d1f;
  color: #fff;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}
.pn-update__text {
  flex: 1 1 180px;
}
.pn-update__actions {
  display: flex;
  gap: 8px;
  margin-left: auto;
}
.pn-slide-enter-active,
.pn-slide-leave-active {
  transition: transform 0.25s ease, opacity 0.25s ease;
}
.pn-slide-enter-from,
.pn-slide-leave-to {
  transform: translateY(20px);
  opacity: 0;
}
</style>
