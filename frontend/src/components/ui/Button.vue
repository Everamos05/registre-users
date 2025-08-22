<script setup>
const props = defineProps({
  variant: { type: String, default: 'primary' }
})
</script>

<template>
  <button
    :class="[
      'px-6 py-3 rounded-xl font-semibold transition hover:shadow-md',
      variant === 'primary' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
    ]"
  >
    <slot />
  </button>
</template>
