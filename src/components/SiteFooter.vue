<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import { profile } from '@/data/profile'
import { useI18n } from '@/i18n'
import { useLocalTime } from '@/composables/useUi'

const { t, locale } = useI18n()
const { time } = useLocalTime(profile.timezone)
const year = new Date().getFullYear()

const nav = [
  { id: 'about', key: 'nav.about' },
  { id: 'work', key: 'nav.work' },
  { id: 'skills', key: 'nav.skills' },
  { id: 'contact', key: 'nav.contact' },
]
</script>

<template>
  <footer class="relative border-t border-white/[0.06] bg-black/20 pt-14">
    <div class="shell">
      <div class="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.9fr]">
        <div>
          <a href="#home" class="inline-flex items-center gap-3">
            <span
              class="grid size-9 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-violet/25 to-cyan/15 font-display text-[13px] font-bold text-white"
              >MS</span
            >
            <span class="font-display text-[14px] font-semibold text-white">{{ profile.name }}</span>
          </a>
          <p class="mt-4 max-w-[34ch] text-[13px] leading-relaxed text-fog/70">
            {{ t('footer.tagline') }}
          </p>
          <div class="mt-5 flex flex-wrap gap-2">
            <a
              v-for="social in profile.socials"
              :key="social.label"
              :href="social.href"
              :target="social.href.startsWith('http') ? '_blank' : undefined"
              :rel="social.href.startsWith('http') ? 'noopener noreferrer' : undefined"
              class="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11.5px] text-fog transition-colors hover:border-violet/40 hover:text-white"
            >
              {{ social.label }}
              <AppIcon name="arrow-up-right" :size="11" />
            </a>
          </div>
        </div>

        <div>
          <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-fog/45">
            {{ t('nav.menu') }}
          </p>
          <ul class="mt-4 space-y-2.5">
            <li v-for="item in nav" :key="item.id">
              <a
                :href="`#${item.id}`"
                class="text-[13.5px] text-fog transition-colors hover:text-white"
                >{{ t(item.key) }}</a
              >
            </li>
          </ul>
        </div>

        <div>
          <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-fog/45">
            {{ t('footer.localTime') }}
          </p>
          <p class="mt-4 flex items-baseline gap-2 font-mono text-[28px] leading-none text-white">
            {{ time || '--:--' }}
            <span class="text-[11px] font-normal text-fog/50">WIB</span>
          </p>
          <p class="mt-2 text-[12px] text-fog/60">{{ profile.location }}</p>
          <a
            href="#home"
            class="mt-5 inline-flex items-center gap-2 text-[12px] text-fog/70 transition-colors hover:text-white"
          >
            <AppIcon name="arrow-right" :size="13" class="-rotate-90" />
            {{ t('footer.top') }}
          </a>
        </div>
      </div>

      <div class="hairline"></div>

      <div
        class="flex flex-col gap-3 py-6 text-[11.5px] text-fog/50 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>© {{ year }} {{ profile.name }}. {{ t('footer.rights') }}</p>
        <p class="flex items-center gap-2 font-mono text-[10.5px]">
          <span class="size-1 rounded-full bg-violet/70" aria-hidden="true"></span>
          {{ t('footer.built') }}
        </p>
      </div>
    </div>

    <span class="sr-only">{{ locale === 'id' ? 'Bahasa Indonesia' : 'English' }}</span>
  </footer>
</template>
