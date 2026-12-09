<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import { profile } from '@/data/profile'
import { useI18n } from '@/i18n'
import { trackSpotlight } from '@/composables/useInteraction'

const { t } = useI18n()

const [firstName, ...rest] = profile.name.split(' ')
const lastName = rest.join(' ')

const chips = [
  { label: 'Vue 3', class: 'left-[-1.25rem] top-[4.5rem]', delay: '0s' },
  { label: 'TypeScript', class: 'right-[-1.5rem] top-[2.75rem]', delay: '1.4s' },
  { label: 'Node.js', class: 'right-[-1rem] bottom-[6.5rem]', delay: '2.6s' },
  { label: 'PostgreSQL', class: 'left-[-1.75rem] bottom-[4.5rem]', delay: '3.6s' },
]
</script>

<template>
  <section id="home" class="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
    <div class="shell grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
      <div class="relative z-10">
        <div
          class="animate-rise inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] py-1 pl-2 pr-3.5 text-[11.5px] font-medium text-emerald-200/90"
          style="animation-delay: 80ms"
        >
          <span class="relative flex size-2">
            <span
              class="animate-pulse-dot absolute inline-flex size-2 rounded-full bg-emerald-400"
            ></span>
          </span>
          {{ t('hero.available') }}
        </div>

        <p
          class="animate-rise mt-7 font-mono text-[12.5px] uppercase tracking-[0.22em] text-fog/80"
          style="animation-delay: 140ms"
        >
          {{ t('hero.hello') }}
        </p>

        <h1
          class="animate-rise mt-3 font-display font-semibold leading-[0.98] tracking-[-0.045em]"
          style="animation-delay: 200ms"
        >
          <span class="block text-[clamp(2.9rem,6vw,4.9rem)] text-white text-shadow-glow">{{
            firstName
          }}</span>
          <span
            class="text-gradient block text-[clamp(2.25rem,4.6vw,3.9rem)] pb-1"
            >{{ lastName }}</span
          >
        </h1>

        <div
          class="animate-rise mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13.5px]"
          style="animation-delay: 260ms"
        >
          <span class="font-medium text-white">{{ t('hero.role') }}</span>
          <span class="size-1 rounded-full bg-white/25" aria-hidden="true"></span>
          <span class="font-mono text-[12.5px] text-fog">Vue · Node · React · Laravel · MySQL · PostgreSQL</span>
          <span class="size-1 rounded-full bg-white/25" aria-hidden="true"></span>
          <span class="inline-flex items-center gap-1.5 font-mono text-[12.5px] text-fog">
            <AppIcon name="pin" :size="13" />
            Depok, ID
          </span>
        </div>

        <p class="lede animate-rise mt-7" style="animation-delay: 320ms">
          {{ t('hero.intro') }}
        </p>

        <div class="animate-rise mt-9 flex flex-wrap items-center gap-3" style="animation-delay: 380ms">
          <a href="#work" class="btn btn-primary">
            {{ t('hero.ctaWork') }}
            <AppIcon name="arrow-right" :size="17" />
          </a>
          <a href="#contact" class="btn btn-ghost">
            {{ t('hero.ctaContact') }}
            <AppIcon name="mail" :size="16" />
          </a>
        </div>

        <div
          class="animate-rise mt-12 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-fog/50"
          style="animation-delay: 460ms"
        >
          <span class="h-px w-10 bg-gradient-to-r from-violet/70 to-transparent" aria-hidden="true"></span>
          {{ t('hero.scroll') }}
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-[440px] lg:mx-0 lg:justify-self-end">
        <div
          class="absolute inset-8 -z-10 rounded-full bg-violet/25 blur-[80px]"
          aria-hidden="true"
        ></div>

        <div
          class="card spotlight animate-float-slow overflow-hidden"
          @mousemove="trackSpotlight"
        >
          <div class="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
            <div class="flex gap-1.5" aria-hidden="true">
              <span class="size-2.5 rounded-full bg-[#ff5f57]/70"></span>
              <span class="size-2.5 rounded-full bg-[#febc2e]/70"></span>
              <span class="size-2.5 rounded-full bg-[#28c840]/70"></span>
            </div>
            <span class="ml-1 font-mono text-[11.5px] text-fog/80">developer.ts</span>
            <AppIcon name="terminal" :size="14" class="ml-auto text-fog/40" />
          </div>

          <div class="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.9]">
            <div class="flex gap-4">
              <span class="w-4 shrink-0 select-none text-right text-white/20">1</span>
              <span><span class="text-[#c4b5fd]">const</span> <span class="text-[#93c5fd]">muchlas</span> <span class="text-white/40">=</span> <span class="text-white/40">{</span></span>
            </div>
            <div class="flex gap-4">
              <span class="w-4 shrink-0 select-none text-right text-white/20">2</span>
              <span class="pl-4"><span class="text-[#7dd3fc]">role</span><span class="text-white/40">:</span> <span class="text-[#5eead4]">'Fullstack Developer'</span><span class="text-white/40">,</span></span>
            </div>
            <div class="flex gap-4">
              <span class="w-4 shrink-0 select-none text-right text-white/20">3</span>
              <span class="pl-4"><span class="text-[#7dd3fc]">stack</span><span class="text-white/40">: [</span><span class="text-[#5eead4]">'Vue'</span><span class="text-white/40">,</span> <span class="text-[#5eead4]">'TypeScript'</span><span class="text-white/40">,</span></span>
            </div>
            <div class="flex gap-4">
              <span class="w-4 shrink-0 select-none text-right text-white/20">4</span>
              <span class="pl-[3.4rem]"><span class="text-[#5eead4]">'Node.js'</span><span class="text-white/40">,</span> <span class="text-[#5eead4]">'PostgreSQL'</span><span class="text-white/40">],</span></span>
            </div>
            <div class="flex gap-4">
              <span class="w-4 shrink-0 select-none text-right text-white/20">5</span>
              <span class="pl-4"><span class="text-[#7dd3fc]">location</span><span class="text-white/40">:</span> <span class="text-[#5eead4]">'Depok, ID'</span><span class="text-white/40">,</span></span>
            </div>
            <div class="flex gap-4">
              <span class="w-4 shrink-0 select-none text-right text-white/20">6</span>
              <span class="pl-4"><span class="text-[#7dd3fc]">available</span><span class="text-white/40">:</span> <span class="text-[#fbbf24]">true</span><span class="text-white/40">,</span></span>
            </div>
            <div class="flex gap-4">
              <span class="w-4 shrink-0 select-none text-right text-white/20">7</span>
              <span><span class="text-white/40">}</span></span>
            </div>
            <div class="flex gap-4 pt-1">
              <span class="w-4 shrink-0 select-none text-right text-white/20">8</span>
              <span><span class="text-white/30">// </span><span class="text-[#64748b]">let's build something →</span></span>
            </div>
          </div>

          <div class="flex items-center justify-between border-t border-white/[0.06] px-4 py-2.5">
            <span class="flex items-center gap-1.5 font-mono text-[10.5px] text-fog/60">
              <span class="size-1.5 rounded-full bg-emerald-400"></span>
              status: online
            </span>
            <span class="font-mono text-[10.5px] text-fog/40">UTF-8 · TS</span>
          </div>
        </div>

        <div
          v-for="chip in chips"
          :key="chip.label"
          class="chip animate-float absolute hidden lg:inline-flex"
          :class="chip.class"
          :style="{ animationDelay: chip.delay }"
        >
          <span
            class="size-1.5 rounded-full"
            :style="{
              backgroundImage: 'linear-gradient(135deg,#a78bfa,#22d3ee)',
            }"
            aria-hidden="true"
          ></span>
          {{ chip.label }}
        </div>
      </div>
    </div>
  </section>
</template>
