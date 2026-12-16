<template>
  <div>
    <TopBar />
    <HeroSection />
    <!-- 3 cells tall: the hero title hangs into the top of this band. -->
    <MarqueeStrip :words="strips.about" variant="coral" :repeat="16" :rows="3" />

    <ProjectPlate :plate="about" />

    <MarqueeStrip :words="strips.work" variant="dark" separator="dash" :repeat="16" />

    <div id="work">
      <p v-if="error" class="wrap tag co status">Projects could not be loaded right now.</p>

      <ProjectPlate v-for="plate in plates" :key="plate.numeral" :plate="plate" />
    </div>

    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import { about, strips } from '~/data/site'

// Runs on the server during SSR; the result is sent along with the HTML, so the browser doesn't fetch it twice.
const { data: projects, error } = await useFetch('/api/projects', {
  default: () => [],
})

const plates = computed(() => projects.value.map(projectToPlate))
</script>

<style scoped>
/* Whole cells, like every other block: anything else here pushes the footer off the grid. */
.status {
  display: flex;
  align-items: center;
  height: calc(var(--grid) * 2);
}
</style>
