<script setup>
import { useStorage } from '@vueuse/core';
import { useI18n } from 'vue-i18n';
const { t, locale } = useI18n();
const localLang = useStorage('app-locale', 'ru');
const props = defineProps({
  name: String,
  number: Number
});
</script>

<template>
  <div class="w-full max-w-xl h-auto mx-auto">
    <div class="flex flex-col w-full py-2 justify-between">
      <div class="flex flex-row items-center gap-x-4 w-full">
        <div class="flex items-center justify-center w-12 h-12 shrink-0 rounded-full bg-gray-200">
          {{ name.charAt(0) }}
        </div>
        <div class="flex flex-col">
          <div>
            {{ name }}
          </div>
          <div>
            {{ number }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>