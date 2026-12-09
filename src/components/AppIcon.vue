<script setup lang="ts">
import { computed } from 'vue'
import { icons } from '@/data/icons'

const props = withDefaults(
  defineProps<{
    name: keyof typeof icons | string
    size?: number | string
    strokeWidth?: number
  }>(),
  { size: 20, strokeWidth: 1.75 },
)

const paths = computed(() => icons[props.name] ?? [])
const dimension = computed(() =>
  typeof props.size === 'number' ? `${props.size}px` : props.size,
)
</script>

<template>
  <svg
    :width="dimension"
    :height="dimension"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path v-for="(d, i) in paths" :key="i" :d="d" />
  </svg>
</template>
