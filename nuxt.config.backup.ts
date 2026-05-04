// https://nuxt.com/docs/api/configuration/nuxt-config
import process from 'node:process'

const sw = process.env.SW === 'true'

export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',

  devtools: { enabled: true },

  app: {
    head: {
      title: "پنل مدیریت ابرخودرو",
      meta: [
        { name: 'description', content: 'خرید و فروش خودرو در بستری امن و بدون ریسک' },
      ],
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
    },
  },

  build: {
    transpile: ['echarts', 'zrender', 'tslib'],
  },
  plugins: ['~/plugins/auto-animate.client.ts' ],

  modules: [
    'nuxt-appwrite',
    '@nuxtjs/i18n',
    'nuxt-snackbar',
    '@nuxt/ui',
    '@sidebase/nuxt-pdf',
    '@nuxtjs/color-mode',
    '@vite-pwa/nuxt',
    'nuxt-echarts',
    '@nuxtjs/sitemap',
    [
      '@vee-validate/nuxt',
      {
        autoImports: true,
        componentNames: {
          Form: 'VeeForm',
          Field: 'VeeField',
          FieldArray: 'VeeFieldArray',
          ErrorMessage: 'VeeErrorMessage',
        },
      },
    ],
  ],
  appwrite: {
    endpoint: 'https://appwrite.abarkhodro.ir/v1',
    project: 'abarkhodro',
  },
  i18n: {
    locales: ['en', 'fa'],
    defaultLocale: 'en',
    vueI18n: './i18n.config.ts'
  },
  snackbar: {
    bottom: true,
    right: true,
    duration: 5000
  },
  echarts: {
    charts: ['BarChart', 'LineChart'],
    components: ['DatasetComponent', 'GridComponent', 'TooltipComponent'],
  },
  pwa: {
    strategies: sw ? 'injectManifest' : 'generateSW',
    srcDir: sw ? 'service-worker' : undefined,
    filename: sw ? 'sw.ts' : undefined,
    registerType: 'autoUpdate',
    manifest: {
      name: 'پنل مدیریت ابرخودرو',
      short_name: 'پنل مدیریت ابرخودرو',
      description: 'خرید و فروش خودرو در بستری امن و بدون ریسک',
      theme_color: '#525FE1',
      icons: [
        {
          "src": "/images/app-icon/app-icon-48x48.png",
          "sizes": "48x48",
          "type": "image/png"
        },
        {
          "src": "/images/app-icon/app-icon-72x72.png",
          "sizes": "72x72",
          "type": "image/png"
        },
        {
          "src": "/images/app-icon/app-icon-96x96.png",
          "sizes": "96x96",
          "type": "image/png"
        },
        {
          "src": "/images/app-icon/app-icon-144x144.png",
          "sizes": "144x144",
          "type": "image/png"
        },
        {
          "src": "/images/app-icon/app-icon-168x168.png",
          "sizes": "168x168",
          "type": "image/png"
        },
        {
          "src": "/images/app-icon/app-icon-192x192.png",
          "sizes": "192x192",
          "type": "image/png"
        }
      ],
    },
    workbox: {
      globPatterns: ['**/*.{js,css,html,png,svg,ico}'],
    },
    injectManifest: {
      globPatterns: ['**/*.{js,css,html,png,svg,ico}'],
    },
    client: {
      installPrompt: true,
      periodicSyncForUpdates: 20,
    },
    devOptions: {
      enabled: true,
      suppressWarnings: true,
      navigateFallback: '/',
      navigateFallbackAllowlist: [/^\/$/],
      type: 'module',
    }
  }

})
