import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';

const routes = [
  { path: '/', component: Home },
  //{ path: '/services', component: () => import('../pages/Services.vue') },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});