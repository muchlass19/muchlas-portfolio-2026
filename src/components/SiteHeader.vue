<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import { profile } from '@/data/profile'
import { useI18n } from '@/i18n'
import { useScrollSpy } from '@/composables/useUi'
import type { Locale } from '@/data/profile'

const { t, locale, setLocale } = useI18n()

const scrolled = ref(false)
const open = ref(false)
const progress = ref(0)

const { active } = useScrollSpy(['home', 'about', 'work', 'skills', 'contact'])

const localeOptions: Locale[] = ['id', 'en']

const links = computed(() => [
  { id: 'about', label: t('nav.about') },
  { id: 'work', label: t('nav.work') },
  { id: 'skills', label: t('nav.skills') },
  { id: 'contact', label: t('nav.contact') },
])

function onScroll() {
  scrolled.value = window.scrollY > 10
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
}

function chooseLocale(next: Locale) {
  if (next !== locale.value) setLocale(next)
}

watch(open, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50">
    <div
      class="absolute inset-0 -z-10 transition-all duration-300"
      :class="
        scrolled
          ? 'bg-ink/75 backdrop-blur-xl border-b border-white/[0.07] shadow-[0_16px_40px_-30px_rgba(0,0,0,1)]'
          : 'bg-transparent border-b border-transparent'
      "
      aria-hidden="true"
    ></div>

    <div class="h-[2px] w-full bg-transparent" aria-hidden="true">
      <div
        class="h-full origin-left bg-gradient-to-r from-violet via-fuchsia-400 to-cyan transition-transform duration-150"
        :style="{ transform: `scaleX(${progress})` }"
      ></div>
    </div>

    <div class="shell flex h-[68px] items-center justify-between gap-4 sm:h-[76px]">
      <a
        href="#home"
        class="group flex items-center gap-3 rounded-full"
        :aria-label="`${profile.name} — ${t('nav.home')}`"
      >
        <span
          class="grid size-9 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-violet/25 to-cyan/15 font-display text-[13px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.18)] transition-transform duration-300 group-hover:-rotate-6"
          >MS</span
        >
        <span class="hidden sm:block">
          <span class="block text-[13px] font-semibold leading-tight text-white">{{
            profile.shortName
          }}</span>
          <span class="block font-mono text-[10px] uppercase tracking-[0.18em] text-fog/70"
            >Fullstack dev</span
          >
        </span>
      </a>

      <nav class="hidden items-center gap-1 md:flex" :aria-label="t('nav.label')">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          class="group relative rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200"
          :class="active === link.id ? 'text-white' : 'text-fog hover:text-white'"
          :aria-current="active === link.id ? 'true' : undefined"
        >
          {{ link.label }}
          <span
            class="absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gradient-to-r from-violet to-cyan transition-transform duration-300"
            :class="active === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'"
            aria-hidden="true"
          ></span>
        </a>
      </nav>

      <div class="flex items-center gap-2 sm:gap-3">
        <div
          class="flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5"
          role="group"
          aria-label="Language"
        >
          <button
            v-for="option in localeOptions"
            :key="option"
            type="button"
            class="rounded-full px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wide transition-colors duration-200"
            :class="
              locale === option
                ? 'bg-white text-ink shadow-[0_2px_10px_-4px_rgba(0,0,0,.8)]'
                : 'text-fog hover:text-white'
            "
            :aria-pressed="locale === option"
            @click="chooseLocale(option)"
          >
            {{ option }}
          </button>
        </div>

        <a href="#contact" class="btn btn-primary hidden h-9 px-4 text-[13px] sm:inline-flex">
          {{ t('nav.cta') }}
          <AppIcon name="arrow-up-right" :size="15" />
        </a>

        <button
          type="button"
          class="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white md:hidden"
          :aria-expanded="open"
          aria-controls="mobile-nav"
          :aria-label="open ? t('nav.close') : t('nav.menu')"
          @click="open = !open"
        >
          <AppIcon :name="open ? 'close' : 'menu'" :size="18" />
        </button>
      </div>
    </div>

    <Transition name="menu">
      <div v-if="open" id="mobile-nav" class="md:hidden">
        <div
          class="fixed inset-0 top-[70px] -z-10 bg-ink/70 backdrop-blur-sm"
          aria-hidden="true"
          @click="open = false"
        ></div>
        <div class="shell pb-4">
          <nav
            class="card flex flex-col gap-1 p-3"
            :aria-label="t('nav.label')"
          >
            <a
              v-for="(link, index) in links"
              :key="link.id"
              :href="`#${link.id}`"
              class="flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium text-mist transition-colors hover:bg-white/[0.06] hover:text-white"
              @click="open = false"
            >
              {{ link.label }}
              <span class="font-mono text-[11px] text-fog/50">0{{ index + 1 }}</span>
            </a>
            <a href="#contact" class="btn btn-primary mt-2 w-full" @click="open = false">
              {{ t('nav.cta') }}
              <AppIcon name="arrow-up-right" :size="16" />
            </a>
          </nav>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
