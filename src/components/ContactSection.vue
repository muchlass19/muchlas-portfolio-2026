<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { profile } from '@/data/profile'
import { useI18n } from '@/i18n'
import { useClipboard } from '@/composables/useInteraction'

const { t } = useI18n()
const { copied, copy } = useClipboard()

const form = reactive({ name: '', email: '', message: '' })
const touched = reactive({ name: false, email: false, message: false })
const submitted = ref(false)
const sent = ref(false)

const valid = computed(() => ({
  name: form.name.trim().length >= 2,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()),
  message: form.message.trim().length >= 10,
}))

function showError(field: keyof typeof valid.value) {
  return (submitted.value || touched[field]) && !valid.value[field]
}

function submit() {
  submitted.value = true
  if (!valid.value.name || !valid.value.email || !valid.value.message) return

  const subject = encodeURIComponent(`Portfolio inquiry — ${form.name}`)
  const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`)
  window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  sent.value = true
}
</script>

<template>
  <section id="contact" class="section pt-0">
    <div class="shell">
      <div
        v-reveal
        class="relative overflow-hidden rounded-[1.6rem] bg-[linear-gradient(140deg,rgba(139,92,246,.55),rgba(255,255,255,.08)_38%,rgba(34,211,238,.45))] p-px"
      >
        <div
          class="absolute -left-24 -top-24 size-72 rounded-full bg-violet/20 blur-[90px]"
          aria-hidden="true"
        ></div>
        <div
          class="absolute -bottom-28 -right-16 size-72 rounded-full bg-cyan/15 blur-[90px]"
          aria-hidden="true"
        ></div>

        <div
          class="relative rounded-[calc(1.6rem-1px)] bg-[#0a0c12]/95 p-6 backdrop-blur-xl sm:p-9 lg:p-11"
        >
          <div class="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <p class="eyebrow">{{ t('contact.eyebrow') }}</p>
              <h2 class="section-title mt-5 max-w-[16ch]">{{ t('contact.title') }}</h2>
              <p class="lede mt-5 text-[0.95rem]">{{ t('contact.desc') }}</p>

              <div class="mt-8">
                <p class="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fog/55">
                  {{ t('contact.emailLabel') }}
                </p>
                <div class="mt-2 flex flex-wrap items-center gap-2">
                  <a
                    :href="`mailto:${profile.email}`"
                    class="group inline-flex items-center gap-2 font-display text-[clamp(1.05rem,2.4vw,1.35rem)] font-semibold text-white transition-colors hover:text-[#c4b5fd]"
                  >
                    {{ profile.email }}
                    <AppIcon
                      name="arrow-up-right"
                      :size="16"
                      class="text-fog transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                  <button
                    type="button"
                    class="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10.5px] text-fog transition-colors hover:border-white/25 hover:text-white"
                    @click="copy(profile.email)"
                  >
                    <AppIcon :name="copied ? 'check' : 'copy'" :size="12" />
                    {{ copied ? t('contact.copied') : t('contact.copy') }}
                  </button>
                </div>
              </div>

              <div class="mt-8 border-t border-white/[0.07] pt-6">
                <ul class="space-y-1">
                  <li v-for="social in profile.socials" :key="social.label">
                    <a
                      :href="social.href"
                      :target="social.href.startsWith('http') ? '_blank' : undefined"
                      :rel="social.href.startsWith('http') ? 'noopener noreferrer' : undefined"
                      class="group flex items-center justify-between rounded-lg px-1 py-2 text-[13px] transition-colors hover:text-white"
                    >
                      <span class="flex items-center gap-3">
                        <span class="font-medium text-mist group-hover:text-white">{{
                          social.label
                        }}</span>
                        <span class="font-mono text-[11px] text-fog/50">{{ social.handle }}</span>
                      </span>
                      <AppIcon
                        name="arrow-up-right"
                        :size="14"
                        class="text-fog/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <form class="relative" novalidate @submit.prevent="submit">
              <div class="grid gap-4">
                <div class="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      for="contact-name"
                      class="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-fog/60"
                      >{{ t('contact.formName') }}</label
                    >
                    <input
                      id="contact-name"
                      v-model="form.name"
                      type="text"
                      class="form-field"
                      :placeholder="t('contact.formNamePh')"
                      autocomplete="name"
                      :aria-invalid="showError('name')"
                      aria-describedby="contact-name-error"
                      @blur="touched.name = true"
                    />
                    <p
                      v-if="showError('name')"
                      id="contact-name-error"
                      class="mt-1.5 text-[11.5px] text-red-300"
                    >
                      {{ t('contact.errors.name') }}
                    </p>
                  </div>

                  <div>
                    <label
                      for="contact-email"
                      class="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-fog/60"
                      >{{ t('contact.formEmail') }}</label
                    >
                    <input
                      id="contact-email"
                      v-model="form.email"
                      type="email"
                      class="form-field"
                      :placeholder="t('contact.formEmailPh')"
                      autocomplete="email"
                      :aria-invalid="showError('email')"
                      aria-describedby="contact-email-error"
                      @blur="touched.email = true"
                    />
                    <p
                      v-if="showError('email')"
                      id="contact-email-error"
                      class="mt-1.5 text-[11.5px] text-red-300"
                    >
                      {{ t('contact.errors.email') }}
                    </p>
                  </div>
                </div>

                <div>
                  <label
                    for="contact-message"
                    class="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-fog/60"
                    >{{ t('contact.formMessage') }}</label
                  >
                  <textarea
                    id="contact-message"
                    v-model="form.message"
                    rows="5"
                    class="form-field resize-y"
                    :placeholder="t('contact.formMessagePh')"
                    :aria-invalid="showError('message')"
                    aria-describedby="contact-message-error"
                    @blur="touched.message = true"
                  ></textarea>
                  <p
                    v-if="showError('message')"
                    id="contact-message-error"
                    class="mt-1.5 text-[11.5px] text-red-300"
                  >
                    {{ t('contact.errors.message') }}
                  </p>
                </div>

                <div class="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" class="btn btn-primary w-full sm:w-auto">
                    {{ t('contact.send') }}
                    <AppIcon name="send" :size="15" />
                  </button>
                  <p class="max-w-[24ch] font-mono text-[10.5px] leading-relaxed text-fog/45">
                    {{ t('contact.formNote') }}
                  </p>
                </div>

                <p
                  v-if="sent"
                  class="flex items-start gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] px-3.5 py-2.5 text-[12px] leading-relaxed text-emerald-200/90"
                  role="status"
                >
                  <AppIcon name="check" :size="14" class="mt-0.5 shrink-0" />
                  {{ t('contact.success') }}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
