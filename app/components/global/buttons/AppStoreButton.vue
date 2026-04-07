<script setup lang="ts">
// Imports


// i18n
const { t } = useI18n()

defineProps({
  color: {
    type: String,
    required: false,
  },
})
</script>
<template>
  <div class="cursor-pointer w-full">
    <Button class="flex items-center gap-2 md:min-w-50 w-40 h-16.5" aria-label="App Store">
      <!-- <NuxtImg placeholder="/media/loaders/spinner.svg" src="/media/icons/global/app-store.svg" alt="App Store Icon"
        class="w-8 h-8" /> -->
      <div class="flex flex-col items-start">
        <p class="md:text-sm text-xs font-regular text-white">{{ t('COMMON.BUTTONS.getItOn') }}</p>
        <p class="md:text-xl text-base font-bold text-white">App Store</p>
      </div>
    </Button>
  </div>
</template>
