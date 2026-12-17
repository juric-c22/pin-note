import { createRouter, createWebHistory } from 'vue-router';

import MainLayout from '@/layouts/MainLayout.vue';

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', name: 'notes', component: () => import('@/pages/NotesPage.vue'), meta: { title: 'Notizen' } },
      { path: 'impressum', name: 'impressum', component: () => import('@/pages/ImpressumPage.vue'), meta: { title: 'Impressum' } },
    ],
  },
  { path: '/:catchAll(.*)*', redirect: '/' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · PinNote` : 'PinNote';
});

export default router;
