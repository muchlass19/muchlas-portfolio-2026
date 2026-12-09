<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import { facts, profile } from '@/data/profile'
import { useI18n } from '@/i18n'
import { trackSpotlight } from '@/composables/useInteraction'

const { t, pick, ta } = useI18n()
</script>

<template>
  <section id="about" class="section">
    <div class="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <div class="relative">
        <div
          v-reveal
          class="card spotlight sticky top-28 overflow-hidden p-1.5"
          @mousemove="trackSpotlight"
        >
          <div
            class="relative flex aspect-[4/4.4] flex-col justify-between overflow-hidden rounded-[1rem] border border-white/[0.06] p-6"
          >
            <div
              class="absolute inset-0 -z-10"
              style="
                background:
                  radial-gradient(110% 90% at 15% 0%, rgba(139, 92, 246, 0.28), transparent 55%),
                  radial-gradient(90% 80% at 90% 100%, rgba(34, 211, 238, 0.18), transparent 60%),
                  #0a0c12;
              "
              aria-hidden="true"
            ></div>
            <div
              class="absolute inset-0 -z-10 bg-grid opacity-60"
              aria-hidden="true"
            ></div>

            <div class="flex items-start justify-between">
              <span
                class="rounded-full border border-white/10 bg-black/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-fog/80 backdrop-blur"
              >
                {{ pick(profile.role) }}
              </span>
              <span
                class="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/70"
                aria-hidden="true"
              >
                <AppIcon name="sparkle" :size="16" />
              </span>
            </div>

            <div class="relative">
              <span
                class="font-display text-[clamp(4.5rem,12vw,7rem)] font-bold leading-none tracking-[-0.06em] text-white/[0.14]"
                aria-hidden="true"
                >MS</span
              >
              <div class="mt-2">
                <p class="font-display text-lg font-semibold text-white">{{ profile.name }}</p>
                <p class="mt-1 font-mono text-[11px] text-fog/70">
                  {{ profile.location }} · GMT+7
                </p>
              </div>
            </div>

            <div class="flex items-center justify-between border-t border-white/10 pt-4">
              <span class="flex items-center gap-2 font-mono text-[10.5px] text-emerald-200/90">
                <span class="size-1.5 rounded-full bg-emerald-400"></span>
                open to work
              </span>
              <span class="font-mono text-[10.5px] text-fog/50">v.2026</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <p v-reveal class="eyebrow">{{ t('about.eyebrow') }}</p>
        <h2 v-reveal="60" class="section-title mt-5 max-w-[22ch]">{{ t('about.title') }}</h2>

        <div class="mt-7 space-y-5">
          <p v-reveal="120" class="lede">{{ t('about.p1') }}</p>
          <p v-reveal="160" class="lede">{{ t('about.p2') }}</p>
          <p v-reveal="200" class="text-[0.95rem] leading-relaxed text-fog/70">
            {{ t('about.p3') }}
          </p>
        </div>

        <dl
          v-reveal="240"
          class="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/[0.07] pt-8"
        >
          <div v-for="fact in facts" :key="fact.label.id">
            <dt class="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog/55">
              {{ pick(fact.label) }}
            </dt>
            <dd class="mt-1.5 text-[14.5px] font-medium text-white">{{ pick(fact.value) }}</dd>
          </div>
        </dl>

        <div v-reveal="280" class="mt-10">
          <p class="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog/55">
            <AppIcon name="sparkle" :size="13" class="text-violet" />
            {{ t('about.nowLabel') }}
          </p>
          <ul class="mt-4 space-y-2.5">
            <li
              v-for="item in ta('about.now')"
              :key="item"
              class="flex items-start gap-3 text-[13.5px] leading-relaxed text-fog"
            >
              <span
                class="mt-[7px] size-1 shrink-0 rounded-full bg-gradient-to-r from-violet to-cyan"
                aria-hidden="true"
              ></span>
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
