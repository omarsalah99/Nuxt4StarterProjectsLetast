// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },
  // App Configurations
  app: {
    head: {
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1',
        },
        {
          charset: 'utf-8',
        },
      ],
    },

    rootId: 'nuxt_4_app_root',

    pageTransition: { name: 'fade', mode: 'out-in' },

    layoutTransition: { name: 'fade', mode: 'out-in' },
  },

  // Runtime Configurations
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.API_BASE_URL,
      mapApiKey: process.env.MAP_API_KEY,
    },
  },
  // Project Css & Scripts Files
  css: ['@/assets/css/main.css'],
  modules: ['@pinia/nuxt', '@nuxt/ui', '@nuxt/image', '@nuxtjs/i18n'],

  // Modules Configurations
  i18n: {
    strategy: 'prefix',
    defaultLocale: 'en',
    compilation: {
      strictMessage: false,
    },
    locales: [
      {
        name: 'English',
        code: 'en',
        iso: 'en-US',
        file: 'en.ts',
        dir: 'ltr',
      },
      {
        name: 'العربية',
        code: 'ar',
        iso: 'ar-EG',
        file: 'ar.ts',
        dir: 'rtl',
      },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_locale',
      redirectOn: 'root',
    },
  },
  ui: {
    prefix: '',
    theme: {
      colors: [
        'brand-primary',
        'brand-secondary',
        'primary',
        'secondary',
        'info',
        'success',
        'warning',
        'error',
      ],
    },
  },
  fonts: {
    families: [{ name: 'Cairo', provider: 'google' }],
  },

  colorMode: {
    preference: 'light',
  },

  image: {
    quality: 85,
    format: ['avif', 'webp'],
  },

  // General Configurations
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  devtools: { enabled: true },
  compatibilityDate: '2026-04-08',
})
