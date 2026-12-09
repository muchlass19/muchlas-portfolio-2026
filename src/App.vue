<script setup lang="ts">
import SiteHeader from '@/components/SiteHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import TechMarquee from '@/components/TechMarquee.vue'
import AboutSection from '@/components/AboutSection.vue'
import CapabilitiesSection from '@/components/CapabilitiesSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { useI18n } from '@/i18n'

const { locale } = useI18n()
</script>

<template>
  <div class="relative min-h-screen overflow-x-clip">
    <a href="#main" class="skip-link">{{
      locale === 'id' ? 'Langsung ke konten' : 'Skip to content'
    }}</a>

    <div class="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div class="bg-grid absolute inset-0 opacity-70"></div>
      <div class="absolute -top-56 left-1/2 h-[560px] w-[min(900px,90vw)] -translate-x-1/2">
        <div class="animate-drift size-full rounded-full bg-violet/[0.16] blur-[130px]"></div>
      </div>
      <div
        class="absolute left-[-10%] top-[28%] size-[420px] rounded-full bg-cyan/[0.07] blur-[130px]"
      ></div>
      <div
        class="absolute right-[-8%] top-[62%] size-[460px] rounded-full bg-fuchsia-500/[0.06] blur-[130px]"
      ></div>
      <div class="absolute inset-0 bg-noise"></div>
    </div>

    <div class="relative z-10">
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <TechMarquee />
        <AboutSection />
        <CapabilitiesSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  </div>
</template>
