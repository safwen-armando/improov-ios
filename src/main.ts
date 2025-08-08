import './assets/main.scss';
import { createPinia } from 'pinia';
import routes from '@/router';
import App from '@/App.vue';
import axios from 'axios';
import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from './stores/auth';
import { createApp } from 'vue';
import icons from '@/icons';
import { library } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import type { IMetableRoute } from '@/models/route';
import routeGuard from '@/middlewares/route';
import { setupCache } from 'axios-cache-interceptor';
import { defineCustomElements } from '@ionic/pwa-elements/loader';
import type { UserResponseInterface } from '@/models/user.ts';
import { Capacitor } from '@capacitor/core';
import { Keyboard, KeyboardResize } from '@capacitor/keyboard';

declare global {
  interface Window {
    $baseURL: string;
  }
}

// @ts-ignore
library.add(...icons);

// Important: If axios is used with multiple domains, the AUTH_TOKEN will be sent to all of them.
// See below for an example using Custom instance defaults instead.
const baseURL = `${import.meta.env.VITE_SERVER_URL ?? ''}/api`;
axios.defaults.headers.post['Content-Type'] = 'application/json';
setupCache(axios, { interpretHeader: false });

const token: string | null = localStorage.getItem('auth-token');
if (token !== null) {
  axios.defaults.headers.common['Authorization'] = token;
}
//axios.defaults.headers.common['ngrok-skip-browser-warning'] = '69420';

const router = createRouter({
  history: createWebHistory(),
  routes: routes.filter((r: IMetableRoute) => r.meta === undefined || r.meta.role === undefined)
});

const app = createApp(App);
app.use(createPinia());
app.component('FontAwesomeIcon', FontAwesomeIcon);
router.beforeEach(routeGuard);

function setBaseURL(baseURL: string): void {
  axios.defaults.baseURL = baseURL;
}

function lazyRoutes(profile: UserResponseInterface): void {
  routes.forEach((route) => {
    if (route?.meta?.role === profile.role) {
      router.addRoute(route);
    }
  });
}

const nonAuthRoutes = ['getting-started', 'login', 'register', 'forgot-password'];

defineCustomElements(window);
setBaseURL((window.$baseURL = baseURL));

if (Capacitor.isNativePlatform()) {
  Keyboard.setResizeMode({ mode: KeyboardResize.None });
}

//
axios
  .get('user')
  .then(({ data }: { data: UserResponseInterface }) => {
    useAuthStore().setProfile(data); // store logged-in user in store
    lazyRoutes(data); // load role specific routes for logged-in user.
    setBaseURL(`${baseURL}/${data.role}`); // Prefix role to all request.
  })
  .finally(() => app.use(router).mount('#app'))
  .catch(function (error) {
    if (
      error.response &&
      error.response.status === 401 &&
      'unauthenticated'.startsWith(error.response.data.message.toLowerCase()) &&
      !nonAuthRoutes.includes(window.location.pathname.replace('/', ''))
    ) {
      useAuthStore().logout();
    }

    // When creating a new user, after they select a role, we want to load that roles specific route
    // to advance their account creation.
    // This mean we have to expose lazyRoute when user is not logged in.
    app.provide('lazyRoutes', lazyRoutes);
  });
