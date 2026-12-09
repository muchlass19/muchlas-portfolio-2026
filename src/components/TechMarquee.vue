<script setup lang="ts">
import { marqueeItems } from '@/data/profile'
import { useI18n } from '@/i18n'

const { t } = useI18n()
</script>

<template>
  <section
    class="group relative overflow-hidden border-y border-white/[0.06] bg-white/[0.012] py-5"
    :aria-label="t('marquee.label')"
  >
    <div class="marquee-mask overflow-hidden">
      <div class="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
        <ul v-for="copy in 2" :key="copy" class="flex items-center" :aria-hidden="copy === 2">
          <li
            v-for="item in marqueeItems"
            :key="`${copy}-${item}`"
            class="flex items-center gap-6 px-6 font-mono text-[12.5px] tracking-wide text-fog/70"
          >
            <span class="whitespace-nowrap">{{ item }}</span>
            <span class="size-1 rotate-45 bg-violet/40" aria-hidden="true"></span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
