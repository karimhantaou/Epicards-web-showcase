import './assets/main.css'

import { createApp } from 'vue';
// @ts-expect-error Vue SFC declarations are not configured in this project.
import App from './App.vue';

createApp(App).mount('#app')
