<template>
  <section
    :id="plate.id"
    ref="root"
    class="plate wrap"
    :style="{ minHeight }"
    :aria-labelledby="headingId"
  >
    <FitText class="numeral" :class="plate.numeralSide" :text="plate.numeral" outline />
    <!-- The + sits on a grid line: x/y are whole cells measured from the plate's corner. -->
    <div class="cross" :style="crossPosition" aria-hidden="true">
      <small>{{ plate.cross.label }}</small>
    </div>

    <div ref="content" class="content">
      <div class="plate-grid">
        <figure class="col" :style="{ '--col': plate.columns.media, '--ratio': plate.ratio, '--mobile-ratio': plate.mobileRatio }">
          <img
            v-if="plate.media.kind === 'image'"
            class="shot"
            :class="{ phone: plate.media.phone }"
            :src="plate.media.src"
            :alt="plate.media.alt"
            loading="lazy"
          >
          <PlaceholderBox v-else class="shot" />
          <figcaption class="tag">{{ plate.caption }}</figcaption>
        </figure>

        <div class="col text" :style="{ '--col': plate.columns.text, '--offset': plate.textOffset }">
          <div class="head">
            <span v-if="plate.kicker" class="tag co kicker">{{ plate.kicker }}</span>
            <h2 :id="headingId" class="title">
              <!-- The SVG letters are hidden from screen readers; this is the heading they read. -->
              <span class="sr-only">{{ plate.title.map(line => line.text).join(' ') }}</span>
              <FitText
                v-for="line in plate.title"
                :key="line.text"
                class="ttl"
                :class="line.style"
                :text="line.text"
                :outline="line.style === 'outline'"
              />
            </h2>
          </div>

          <!-- Snapped to whole cells, so the chips below start on a grid line. -->
          <div ref="bodyBox" :style="{ minHeight: bodyMinHeight }">
            <div ref="bodyContent" class="body-inner">
              <p class="body">{{ plate.body }}</p>
            </div>
          </div>

          <ul class="meta-row" aria-label="Tools used">
            <li v-for="chip in plate.chips" :key="chip.label" class="chip" :class="{ on: chip.highlight }">
              {{ chip.label }}
            </li>
          </ul>

          <a
            v-if="plate.liveUrl"
            class="chip live"
            :href="plate.liveUrl"
            target="_blank"
            rel="noopener"
            :aria-label="`View live: ${plate.title.map(line => line.text).join(' ')} (opens in a new tab)`"
          >View live ↗</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Plate } from '~/data/site'

const props = defineProps<{ plate: Plate }>()

const headingId = computed(() => `plate-${props.plate.numeral}-title`)

const crossPosition = computed(() => ({
  left: `calc(var(--grid) * ${props.plate.cross.x})`,
  top: `calc(var(--grid) * ${props.plate.cross.y})`,
}))

// Vue 3.5: useTemplateRef('root') connects to the element with ref="root".
const minHeight = useGridSnap(useTemplateRef<HTMLElement>('root'), useTemplateRef<HTMLElement>('content'))
const bodyMinHeight = useGridSnap(useTemplateRef<HTMLElement>('bodyBox'), useTemplateRef<HTMLElement>('bodyContent'))
</script>

<style scoped>
.plate { position: relative; }

/*
 * Starts one cell below the plate's top line and leaves at least half a cell below;
 * useGridSnap then rounds the total up to whole cells.
 * flow-root keeps children's margins inside this box, so the measured height is the real one.
 */
.content {
  display: flow-root;
  padding-block: var(--grid) calc(var(--grid) / 2);
}

/*
 * Outlined numeral behind the content: exactly two cells tall, and as wide as its letters
 * need rounded to whole cells, so all four sides of the digits sit on grid lines.
 * --aspect comes from FitText (letter width / height).
 */
.numeral {
  position: absolute;
  top: 0;
  z-index: 1;
  height: calc(var(--grid) * 2);
  width: max(var(--grid), round(nearest, var(--grid) * 2 * var(--aspect), var(--grid)));
  color: var(--coral);
  opacity: 0.72;
  pointer-events: none;
}
.numeral.left { left: 0; }
.numeral.right { right: 0; }

/*
 * A zero-size anchor at the grid point. The two 1px strokes start at the anchor,
 * so they cover the same pixels as the background line they sit on.
 */
.cross {
  position: absolute;
  z-index: 1;
  width: 0;
  height: 0;
  color: var(--coral);
  pointer-events: none;
}
.cross::before,
.cross::after {
  content: '';
  position: absolute;
  background: currentColor;
}
.cross::before { left: -6px; top: 0; width: 13px; height: 1px; }
.cross::after { left: 0; top: -6px; width: 1px; height: 13px; }

.cross small {
  position: absolute;
  left: 10px;
  top: 7px;
  font-size: 10px;
  letter-spacing: 0.14em;
  white-space: nowrap;
  opacity: 0.85;
}

figure { position: relative; }

/* Hangs below the image instead of adding height, so the image's bottom edge stays the block's edge. */
figcaption {
  position: absolute;
  top: 100%;
  margin-top: 10px;
}

/* Width is the column span; the ratio makes the height a whole number of cells too. */
.shot {
  width: 100%;
  aspect-ratio: var(--ratio);
  object-fit: cover;
}

/*
 * A phone screen, with nothing behind it: the grid shows around its rounded corners.
 * 4 x 9 cells is slightly narrower than a phone, so cover trims a few pixels off the sides.
 * The radius is in cells too, so it scales along and hides the screenshot's own corners.
 */
.phone { border-radius: calc(var(--grid) * 0.56); }

.text { padding-top: calc(var(--grid) * var(--offset)); }

/* The kicker hangs above the title, so the title's first line starts on the grid line. */
.head { position: relative; }
.kicker {
  position: absolute;
  bottom: 100%;
  margin-bottom: 12px;
  white-space: nowrap;
}

.title { display: flex; flex-direction: column; }

/*
 * Each title line is one cell tall: cap height on one line, baseline on the next.
 * Width is the letters' natural width rounded to whole cells (stretched or squeezed a
 * little), and a line too long for its column is squeezed to fit.
 */
.ttl {
  height: var(--grid);
  width: min(100%, max(var(--grid), round(nearest, var(--grid) * var(--aspect), var(--grid))));
  color: var(--coral);
}
.ttl.outline { color: var(--paper); }
.ttl.pale { color: var(--paper); }

.body-inner {
  display: flow-root;
  /* One empty cell after the title, so the first sentence starts in a grid corner. */
  padding-block: var(--grid) calc(var(--grid) / 3);
}

/*
 * Chips: half a cell tall and a whole number of cells wide, starting on a grid line.
 * calc-size() rounds the chip's natural width up to whole cells (Chrome/Edge; other
 * browsers keep the natural width). The fill hides grid lines crossing the label.
 */
.meta-row {
  display: flex;
  flex-wrap: wrap;
  margin: 0;
  padding: 0;
  list-style: none;
}

.chip {
  display: flex;
  align-items: center;
  /*
   * 1px larger than its cells, with a -1px margin to compensate: the right and bottom borders
   * then cover the next grid line, and neighbouring chips share a border instead of doubling it.
   */
  height: calc(var(--grid) / 2 + 1px);
  width: calc-size(fit-content, round(up, size, var(--grid)) + 1px);
  margin: 0 -1px -1px 0;
  padding-inline: 10px;
  background: var(--ink);
  border: 1px solid var(--line);
  font-size: clamp(11px, 0.95vw, 14px);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--mute);
}
.chip.on {
  position: relative; /* above a muted neighbour, so the shared border stays coral */
  border-color: var(--coral);
  color: var(--coral);
  font-weight: 500;
}

/* Live link: the same cell shape as the chips, half a cell below them, filled to read as a button. */
.live {
  justify-content: center;
  margin-top: calc(var(--grid) / 2);
  border: 0;
  background: var(--coral);
  color: var(--ink-deep);
  font-weight: 500;
  transition: background-color 0.2s linear;
}
.live:hover { background: var(--paper); }

/* Mobile: media is the full 6-cell frame and a whole number of cells tall; the caption hangs in the cell below it. */
@media (max-width: 860px) {
  .cross { display: none; }
  .shot { aspect-ratio: var(--mobile-ratio); }
  .phone { width: calc(var(--grid) * 4); }
  .text { padding-top: calc(var(--grid) * 2); }
}
</style>
