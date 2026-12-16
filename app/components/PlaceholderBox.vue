<template>
  <!-- A crossed-out box, like a wireframe, for an image that doesn't exist yet. -->
  <div class="placeholder" role="img" :aria-label="label">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" y1="0" x2="100" y2="100" />
      <line x1="100" y1="0" x2="0" y2="100" />
    </svg>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Image coming soon' })
</script>

<style scoped>
/* Colours can be changed from outside by setting --box and --box-line. */
.placeholder {
  position: relative;
  background: var(--box, #d7d5d1);
}

svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

line {
  stroke: var(--box-line, rgb(0 0 0 / 0.18));
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}
</style>
