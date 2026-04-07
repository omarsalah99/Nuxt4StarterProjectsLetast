<script setup lang="ts">
// Imports
import { fetchSocialMediaLinksData } from '@/services/generals'

// Composables
const { data, status } = await fetchSocialMediaLinksData()

// i18n
const { t } = useI18n()

defineProps({
  color: {
    type: String,
    required: false,
    default: 'brand-buttons',
  },
})
</script>
<template>
  <div class="cursor-pointer w-full">
    <Button
      v-if="status === 'success' && data?.data.social_media.social_google_play"
      :to="data.data.social_media.social_google_play"
      target="_blank"
      :color="color"
      class="flex items-center gap-2 md:min-w-50 w-40 h-16.5"
      aria-label="Google Play"
    >
      <NuxtImg
        placeholder="/media/loaders/spinner.svg"
        src="/media/icons/global/google-play.svg"
        alt="Google Play Icon"
        class="w-8 h-8"
      />
      <div class="flex flex-col items-start">
        <p class="md:text-sm text-xs font-regular text-white">{{ t('COMMON.BUTTONS.getItOn') }}</p>
        <p class="md:text-xl text-base font-bold text-white">Google Play</p>
      </div>
    </Button>
  </div>
</template>
