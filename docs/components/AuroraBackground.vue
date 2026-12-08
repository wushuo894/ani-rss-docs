<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const auroraEl = ref(null)

let targetX = 50
let targetY = 22
let currentX = 50
let currentY = 22
let rafId = 0
let reducedMotion = false
let motionQuery = null

function updateVars() {
  const el = auroraEl.value
  if (!el) return
  const hueA = Math.round(192 + (currentX / 100) * 118)
  const hueB = Math.round((hueA + 68 + (currentY / 100) * 32) % 360)
  el.style.setProperty('--aurora-x', `${currentX.toFixed(2)}%`)
  el.style.setProperty('--aurora-y', `${currentY.toFixed(2)}%`)
  el.style.setProperty('--aurora-hue-a', String(hueA))
  el.style.setProperty('--aurora-hue-b', String(hueB))
}

function step() {
  currentX += (targetX - currentX) * 0.08
  currentY += (targetY - currentY) * 0.08
  updateVars()
  if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08) {
    rafId = requestAnimationFrame(step)
  } else {
    rafId = 0
  }
}

function handlePointerMove(event) {
  if (reducedMotion || !window.innerWidth || !window.innerHeight) return
  targetX = Math.min(100, Math.max(0, (event.clientX / window.innerWidth) * 100))
  targetY = Math.min(100, Math.max(0, (event.clientY / window.innerHeight) * 100))
  if (!rafId) {
    rafId = requestAnimationFrame(step)
  }
}

function handleMotionChange(event) {
  reducedMotion = event.matches
  if (reducedMotion && rafId) {
    cancelAnimationFrame(rafId)
    rafId = 0
  }
}

onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotion = motionQuery.matches
    motionQuery.addEventListener?.('change', handleMotionChange)
  }
  updateVars()
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
  window.removeEventListener('pointermove', handlePointerMove)
  motionQuery?.removeEventListener?.('change', handleMotionChange)
})
</script>

<template>
  <div ref="auroraEl" class="vp-aurora-bg" aria-hidden="true" />
</template>

<style scoped>
.vp-aurora-bg {
  --aurora-x: 50%;
  --aurora-y: 22%;
  --aurora-hue-a: 218;
  --aurora-hue-b: 294;
  position: fixed;
  z-index: -1;
  inset: 0;
  pointer-events: none;
  contain: strict;
  background:
    radial-gradient(660px circle at var(--aurora-x) var(--aurora-y), hsla(var(--aurora-hue-a), 90%, 62%, .22), transparent 62%),
    radial-gradient(780px circle at calc(100% - var(--aurora-x)) calc(100% - var(--aurora-y)), hsla(var(--aurora-hue-b), 84%, 60%, .18), transparent 66%),
    radial-gradient(900px circle at 50% 0%, hsla(calc(var(--aurora-hue-a) - 32), 78%, 54%, .11), transparent 70%),
    radial-gradient(rgba(15, 23, 42, .055) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 100% 100%, 26px 26px;
}

:global(html.dark) .vp-aurora-bg {
  background:
    radial-gradient(660px circle at var(--aurora-x) var(--aurora-y), hsla(var(--aurora-hue-a), 90%, 62%, .24), transparent 62%),
    radial-gradient(780px circle at calc(100% - var(--aurora-x)) calc(100% - var(--aurora-y)), hsla(var(--aurora-hue-b), 84%, 60%, .2), transparent 66%),
    radial-gradient(900px circle at 50% 0%, hsla(calc(var(--aurora-hue-a) - 32), 78%, 54%, .12), transparent 70%),
    radial-gradient(rgba(255, 255, 255, .06) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 100% 100%, 26px 26px;
}
</style>
