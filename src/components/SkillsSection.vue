<script setup lang="ts">
import { skillGroups } from '@/data/profile'
import { useI18n } from '@/i18n'
import { trackSpotlight } from '@/composables/useInteraction'

const { t, pick } = useI18n()
</script>

<template>
  <section id="skills" class="section border-y border-white/[0.05] bg-white/[0.012]">
    <div class="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div class="lg:sticky lg:top-28 lg:self-start">
        <p v-reveal class="eyebrow">{{ t('skills.eyebrow') }}</p>
        <h2 v-reveal="60" class="section-title mt-5 max-w-[18ch]">{{ t('skills.title') }}</h2>
        <p v-reveal="120" class="lede mt-6 text-[0.96rem]">{{ t('skills.desc') }}</p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <div
          v-for="(group, index) in skillGroups"
          :key="group.title.id"
          v-reveal="index * 70"
          class="card card-hover spotlight p-6"
          @mousemove="trackSpotlight"
        >
          <div class="relative z-10 flex items-baseline justify-between gap-3">
            <h3 class="font-display text-[15px] font-semibold text-white">
              {{ pick(group.title) }}
            </h3>
            <span class="font-mono text-[10.5px] text-fog/40">
              {{ String(group.items.length).padStart(2, '0') }}
            </span>
          </div>
          <ul class="relative z-10 mt-4 flex flex-wrap gap-1.5">
            <li v-for="item in group.items" :key="item" class="tag">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
