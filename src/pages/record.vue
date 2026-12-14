<script setup>
import { useI18n } from 'vue-i18n';
import arrow from "@/assets/arrow.png";
import { useStorage } from '@vueuse/core';


const localLang = useStorage('app-locale', 'ru');
const { t } = useI18n();
</script>

<template>
  <div class="w-full max-w-xl mx-auto py-6">
    <div class="flex flex-row w-full max-w-xl h-auto mx-auto">
      <router-link to="/login">
        <img :src="arrow" class="w-6 h-6 object-contain shrink-0 rotate-90 mt-[10px]" />
      </router-link>
      <p class="font-bold text-2xl mt-1">{{ t('myRecords') }}</p>
    </div>
  </div>
</template>