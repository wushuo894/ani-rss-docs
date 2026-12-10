// .vitepress/theme/index.js
import DefaultTheme from 'vitepress/theme';

import Layout from './Layout.vue';
import ChangeThePassword from '../../components/ChangeThePassword.vue';
import Contributors from '../../components/Contributors.vue';
import History from '../../components/History.vue';
import HomePage from '../../components/HomePage.vue';

// 引入 Vuetify
import {createVuetify} from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import 'vuetify/styles';
import '@mdi/font/css/materialdesignicons.css';

import {NProgress} from 'nprogress-v2';
import 'nprogress-v2/dist/index.css';
import {inBrowser} from 'vitepress';

import './custom.css';

const vuetify = createVuetify({
    ssr: true,
    components,
    directives,
    theme: {
        defaultTheme: 'aniLight',
        themes: {
            aniLight: {
                dark: false,
                colors: {
                    primary: '#d94e2a',
                    surface: '#ffffff',
                    background: '#ffffff',
                },
            },
            aniDark: {
                dark: true,
                colors: {
                    primary: '#f07a56',
                    surface: '#171a21',
                    background: '#111318',
                },
            },
        },
    },
});

/** @type {import('vitepress').Theme} */
export default {
    Layout,
    extends: DefaultTheme,
    enhanceApp({app, router}) {
        app.component('ChangeThePassword', ChangeThePassword);
        app.component('Contributors', Contributors);
        app.component('History', History);
        app.component('HomePage', HomePage);

        app.use(vuetify);

        if (inBrowser) {
            NProgress.configure({showSpinner: false});
            router.onBeforeRouteChange = () => {
                NProgress.start();
            };
            router.onAfterRouteChange = () => {
                NProgress.done();
            };
        }
    },
};
