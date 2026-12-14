<script setup>
import arrow from "@/assets/arrow.png";
import { useStorage } from '@vueuse/core';
import { useI18n } from 'vue-i18n';
const { t, locale } = useI18n();
const localLang = useStorage('app-locale', 'ru');
</script>

<template>
  <div class="flex flex-row w-full max-w-xl mx-auto py-6">
    <router-link to="/login">
      <img :src="arrow" class="w-6 h-6 object-contain shrink-0 rotate-90 mt-[10px]" />
    </router-link>
    <p class="font-bold text-2xl mt-1">{{ t('myCertificates') }}</p>
  </div>
</template>