<script setup lang="ts">
import { computed, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import type { Project } from '@/data/profile'
import { useI18n } from '@/i18n'
import { trackSpotlight } from '@/composables/useInteraction'

const props = defineProps<{ project: Project }>()

const { t, pick, locale } = useI18n()
const open = ref(false)

const detailsId = computed(() => `project-details-${props.project.id}`)
const coverStyle = computed(() => ({
  '--a1': props.project.accent[0],
  '--a2': props.project.accent[1],
}))
</script>

<template>
  <article
    class="card card-hover spotlight group flex flex-col overflow-hidden"
    @mousemove="trackSpotlight"
  >
    <div
      class="relative aspect-[16/10] overflow-hidden border-b border-white/[0.06]"
      :style="coverStyle"
    >
      <div
        class="absolute inset-0"
        style="
          background:
            radial-gradient(120% 110% at 12% 0%, color-mix(in srgb, var(--a1) 34%, transparent), transparent 58%),
            radial-gradient(100% 100% at 92% 100%, color-mix(in srgb, var(--a2) 26%, transparent), transparent 60%),
            #0a0c13;
        "
        aria-hidden="true"
      ></div>
      <div class="absolute inset-0 bg-grid opacity-40" aria-hidden="true"></div>
      <span
        class="absolute -right-2 bottom-1 select-none font-display text-[6.5rem] font-bold leading-none tracking-[-0.06em] text-white/[0.07]"
        aria-hidden="true"
        >{{ project.index }}</span
      >

      <div
        class="absolute inset-x-5 top-5 bottom-0 rounded-t-xl border border-white/[0.09] border-b-0 bg-black/35 shadow-[0_-10px_40px_-20px_rgba(0,0,0,1)] backdrop-blur-[2px] transition-transform duration-500 group-hover:-translate-y-1"
        aria-hidden="true"
      >
        <div class="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2">
          <span class="size-1.5 rounded-full bg-white/25"></span>
          <span class="size-1.5 rounded-full bg-white/25"></span>
          <span class="size-1.5 rounded-full bg-white/25"></span>
          <span
            class="ml-2 flex-1 truncate rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] text-white/40"
            >{{ project.id }}</span
          >
        </div>
        <div class="flex gap-2.5 p-3">
          <div class="hidden w-1/4 space-y-1.5 sm:block">
            <div class="h-1.5 w-full rounded-full bg-white/15"></div>
            <div class="h-1.5 w-3/4 rounded-full bg-white/10"></div>
            <div class="h-1.5 w-5/6 rounded-full bg-white/10"></div>
            <div class="h-1.5 w-2/3 rounded-full bg-white/10"></div>
          </div>
          <div class="flex-1 space-y-2">
            <div class="h-2 w-2/5 rounded-full bg-white/20"></div>
            <div class="grid grid-cols-3 gap-1.5">
              <div class="h-8 rounded-md border border-white/[0.07] bg-white/[0.05]"></div>
              <div class="h-8 rounded-md border border-white/[0.07] bg-white/[0.05]"></div>
              <div class="h-8 rounded-md border border-white/[0.07] bg-white/[0.05]"></div>
            </div>
            <div class="h-1.5 w-full rounded-full bg-white/10"></div>
            <div class="h-1.5 w-4/5 rounded-full bg-white/[0.07]"></div>
            <div class="h-1.5 w-3/5 rounded-full bg-white/[0.07]"></div>
          </div>
        </div>
      </div>

      <span
        class="absolute right-4 top-4 grid size-8 translate-y-1 place-items-center rounded-full border border-white/15 bg-black/40 text-white/70 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        aria-hidden="true"
      >
        <AppIcon name="arrow-up-right" :size="15" />
      </span>
    </div>

    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <div class="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-fog/55">
        <span>{{ project.year }}</span>
        <span class="size-1 rounded-full bg-white/25" aria-hidden="true"></span>
        <span class="truncate normal-case tracking-normal">{{ pick(project.role) }}</span>
      </div>

      <h3 class="mt-2.5 font-display text-[19px] font-semibold tracking-[-0.01em] text-white">
        {{ pick(project.title) }}
      </h3>
      <p class="mt-2 text-[13.5px] leading-relaxed text-fog/85">
        {{ pick(project.summary) }}
      </p>

      <ul class="mt-4 flex flex-wrap gap-1.5" :aria-label="t('projects.stack')">
        <li v-for="tech in project.stack" :key="tech" class="tag">{{ tech }}</li>
      </ul>

      <div
        class="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        :style="{ gridTemplateRows: open ? '1fr' : '0fr' }"
      >
        <div class="overflow-hidden">
          <ul
            :id="detailsId"
            class="mt-4 space-y-2 border-t border-white/[0.07] pt-4"
            :aria-label="t('projects.detail')"
            :inert="!open"
            :aria-hidden="!open"
          >
            <li
              v-for="highlight in project.highlights[locale]"
              :key="highlight"
              class="flex items-start gap-2.5 text-[13px] leading-relaxed text-fog"
            >
              <span
                class="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-violet/15 text-violet"
                aria-hidden="true"
              >
                <AppIcon name="check" :size="10" :stroke-width="2.6" />
              </span>
              {{ highlight }}
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-auto flex items-center justify-between gap-3 pt-5">
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[12px] font-medium text-mist transition-colors duration-200 hover:border-violet/40 hover:text-white"
          :aria-expanded="open"
          :aria-controls="detailsId"
          @click="open = !open"
        >
          {{ open ? t('projects.close') : t('projects.detail') }}
          <AppIcon
            name="chevron-down"
            :size="13"
            class="transition-transform duration-300"
            :class="open ? 'rotate-180' : ''"
          />
        </button>

        <span class="font-mono text-[10px] uppercase tracking-[0.16em] text-fog/35">case</span>
      </div>
    </div>
  </article>
</template>
