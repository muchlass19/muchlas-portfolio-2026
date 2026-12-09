<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import { capabilities } from '@/data/profile'
import { useI18n } from '@/i18n'
import { trackSpotlight } from '@/composables/useInteraction'

const { t, pick } = useI18n()
</script>

<template>
  <section class="section pt-0">
    <div class="shell">
      <div class="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p v-reveal class="eyebrow">{{ t('capabilities.eyebrow') }}</p>
          <h2 v-reveal="60" class="section-title mt-5 max-w-[24ch]">
            {{ t('capabilities.title') }}
          </h2>
        </div>
        <p v-reveal="120" class="lede max-w-[38ch] text-[0.95rem] md:pb-1 md:text-right">
          {{ t('capabilities.desc') }}
        </p>
      </div>

      <div class="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="(item, index) in capabilities"
          :key="item.icon"
          v-reveal="index * 80"
          class="card card-hover spotlight group relative overflow-hidden p-6"
          @mousemove="trackSpotlight"
        >
          <span
            class="pointer-events-none absolute right-5 top-5 font-mono text-[11px] text-fog/25"
            aria-hidden="true"
            >0{{ index + 1 }}</span
          >

          <span
            class="relative z-10 grid size-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-violet/20 to-cyan/10 text-[#c4b5fd] shadow-[inset_0_1px_0_rgba(255,255,255,.12)] transition-colors duration-300 group-hover:text-white"
          >
            <AppIcon :name="item.icon" :size="20" />
          </span>

          <h3 class="relative z-10 mt-5 font-display text-[15.5px] font-semibold text-white">
            {{ pick(item.title) }}
          </h3>
          <p class="relative z-10 mt-2.5 text-[13.5px] leading-relaxed text-fog/85">
            {{ pick(item.desc) }}
          </p>

          <span
            class="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-violet/60 to-transparent transition-transform duration-500 group-hover:scale-x-100"
            aria-hidden="true"
          ></span>
        </article>
      </div>
    </div>
  </section>
</template>
