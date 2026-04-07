<script lang="ts" setup></script>

<template>
  <div class="flex flex-col items-center md:gap-8 gap-4 xl:px-20 md:px-12 px-5 md:py-12 py-8">
    <div class="flex flex-col items-center">
      <h1 class="text-2xl font-bold">{{ $t('ALERT.title') }}</h1>
      <p class="text-gray-500">{{ $t('ALERT.message') }}</p>
    </div>
    <NuxtImg
      placeholder="/media/loaders/spinner.svg"
      src="/media/imgs/alert.png"
      alt="alert"
      width="200"
      height="200"
    />
    <Button aria-label="close modal" class="w-full" color="brand-primary">{{
      $t('ALERT.ok')
    }}</Button>
  </div>
</template>
