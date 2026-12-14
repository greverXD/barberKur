<script setup>
import { useGlobalStore } from '@/stores/global';
import { RouterLink } from 'vue-router';
import { useStorage } from '@vueuse/core';
import { useI18n } from 'vue-i18n';
const { t, locale } = useI18n();
const localLang = useStorage('app-locale', 'ru');
const store = useGlobalStore();
</script>

<template>
  <div
    v-if="store.selectedBlocks.length"
    class="fixed bottom-0 inset-x-0 z-50 bg-white rounded-t-lg shadow-md mx-auto w-full max-w-xl p-4"
  >
    <div class="flex w-full flex-row justify-between gap-x-4">
      <div>
        <div>
          <ul>
            <li v-for="(block, index) in store.selectedBlocks" :key="index">
              {{ block.moreLabel }}
            </li>
          </ul>
        </div>
      </div>
      <div>
        <div>
          <p class="text-gray-600">{{ formattedTime }}</p>
        </div>
        <div>
          <p class="text-gray-600">
            {{ priceRange.min }}-{{ priceRange.max }} {{ t('currency') }}
          </p>
        </div>
      </div>
    </div>

    <router-link to="/master">
      <div class="flex justify-center w-full h-12 items-center mt-4 rounded-xl bg-black text-white">
        <button>{{ t('book') }}</button>
      </div>
    </router-link>
  </div>
</template>

<style scoped>
</style>