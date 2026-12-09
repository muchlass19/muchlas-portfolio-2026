<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import ProjectCard from './ProjectCard.vue'
import { profile, projects } from '@/data/profile'
import { useI18n } from '@/i18n'

const { t } = useI18n()
const githubUrl = profile.socials.find((social) => social.label === 'GitHub')?.href ?? '#'
</script>

<template>
  <section id="work" class="section">
    <div class="shell">
      <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p v-reveal class="eyebrow">{{ t('projects.eyebrow') }}</p>
          <h2 v-reveal="60" class="section-title mt-5 max-w-[20ch]">{{ t('projects.title') }}</h2>
        </div>
        <p v-reveal="120" class="lede max-w-[42ch] text-[0.95rem] md:text-right">
          {{ t('projects.desc') }}
        </p>
      </div>

      <div class="mt-12 grid gap-5 md:grid-cols-2">
        <ProjectCard
          v-for="(project, index) in projects"
          :key="project.id"
          v-reveal="index * 70"
          :project="project"
        />
      </div>
    </div>
  </section>
</template>
