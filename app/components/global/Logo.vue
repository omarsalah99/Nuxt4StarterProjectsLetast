<script setup lang="ts">
// I18n
const { t, locale } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <NuxtLinkLocale :to="localePath('/')" class="inline-block">
    <NuxtImg
      :src="locale === 'ar' ? '/media/icons/logo-ar-nav.png' : '/media/icons/logo-en-nav.png'"
      placeholder="/media/loaders/spinner.svg"
      :alt="t('COMMON.APP_NAME')"
      class="h-full w-full"
      fetchpriority="high"
    />
  </NuxtLinkLocale>
</template>
