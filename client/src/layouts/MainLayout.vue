<script setup>
import { ref, computed, watch } from 'vue';
import { useQuasar } from 'quasar';
import { useOnline } from '@/composables/useOnline';

const $q = useQuasar();
const { online } = useOnline();

const drawer = ref(false);

// Responsive: ab 600 px Breite (Querformat am Handy, Tablet, Desktop) steht die
// Navigation direkt im Header, darunter (Hochformat) gibt es Burger-Menü + Drawer.
const wide = computed(() => $q.screen.gt.xs);
watch(wide, (isWide) => {
  if (isWide) drawer.value = false;
});

const nav = [
  { to: '/', label: 'Notizen', icon: 'sticky_note_2', caption: 'Alle Notizen' },
  { to: '/impressum', label: 'Impressum', icon: 'info', caption: 'Über PinNote' },
];
</script>

<template>
  <q-layout view="hHh lpR fFf">
    <q-header class="bg-secondary text-white pn-header">
      <q-toolbar class="pn-toolbar">
        <q-btn
          v-if="!wide"
          flat
          round
          dense
          icon="menu"
          aria-label="Menü öffnen"
          class="q-mr-xs"
          @click="drawer = !drawer"
        />

        <router-link to="/" class="pn-brand" aria-label="PinNote – zur Startseite">
          <img src="/logo.svg" alt="" width="34" height="34" class="pn-brand__logo" />
          <span class="pn-brand__name">PinNote</span>
        </router-link>

        <q-space />

        <q-chip
          v-if="!online"
          dense
          square
          color="warning"
          text-color="dark"
          icon="cloud_off"
          label="Offline"
          class="q-mr-sm"
        />

        <q-tabs v-if="wide" no-caps inline-label shrink indicator-color="white" active-color="white" class="pn-tabs">
          <q-route-tab v-for="item in nav" :key="item.to" :to="item.to" :icon="item.icon" :label="item.label" exact />
        </q-tabs>
      </q-toolbar>
    </q-header>

    <q-drawer v-if="!wide" v-model="drawer" behavior="mobile" overlay :width="288" class="pn-drawer">
      <div class="pn-drawer__head">
        <img src="/logo.svg" alt="PinNote Logo" width="52" height="52" />
        <div>
          <div class="pn-drawer__name">PinNote</div>
          <div class="pn-drawer__tagline">Notizen, die wissen, wo sie hingehören.</div>
        </div>
      </div>

      <q-list padding class="pn-nav">
        <q-item
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          exact
          clickable
          v-ripple
          active-class="pn-nav__active"
          @click="drawer = false"
        >
          <q-item-section avatar>
            <q-icon :name="item.icon" />
          </q-item-section>
          <q-item-section>
            <q-item-label class="pn-nav__label">{{ item.label }}</q-item-label>
            <q-item-label caption>{{ item.caption }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<style scoped lang="scss">
.pn-header {
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 64, 160, 0.18);
}
.pn-toolbar {
  min-height: 56px;
  padding-left: max(12px, env(safe-area-inset-left));
  padding-right: max(12px, env(safe-area-inset-right));
}
.pn-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: inherit;
  text-decoration: none;
}
.pn-brand__logo {
  border-radius: 8px;
  box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.85), 0 1px 3px rgba(0, 0, 0, 0.2);
}
.pn-brand__name {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.pn-tabs :deep(.q-tab) {
  min-height: 56px;
  padding: 0 14px;
  font-weight: 600;
}
.pn-drawer__head {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px 16px 16px;
  border-bottom: 1px solid var(--pn-separator);
}
.pn-drawer__head img {
  border-radius: 12px;
  flex: none;
}
.pn-drawer__name {
  font-size: 20px;
  font-weight: 700;
}
.pn-drawer__tagline {
  font-size: 13px;
  line-height: 1.35;
  color: var(--pn-secondary-label);
}
.pn-nav .q-item {
  margin: 2px 8px;
  border-radius: 10px;
  color: var(--pn-label);
}
.pn-nav__label {
  font-size: 16px;
  font-weight: 600;
}
.pn-nav__active {
  background: #e5f0ff;
  color: $primary;
}
</style>
