<template>
  <div class="contributors-list">
    <v-tooltip v-for="it in contributors" :key="it.login" :text="it.login" location="top">
      <template #activator="{ props }">
        <a v-bind="props" :href="it.html_url" target="_blank" rel="noopener noreferrer" class="contributor-link">
          <v-avatar size="54" class="contributor-avatar">
            <img :src="it.avatar_url" :alt="it.login" class="contributor-img" loading="lazy" />
          </v-avatar>
        </a>
      </template>
    </v-tooltip>
  </div>
</template>

<script setup>
import {onMounted, ref} from "vue";

const contributors = ref([]);

onMounted(() => {
  fetch('https://api.github.com/repos/wushuo894/ani-rss/contributors')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          contributors.value = data;
        }
      })
      .catch(() => {});
});
</script>

<style scoped>
.contributors-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.contributor-link {
  display: inline-flex;
  border-radius: 50%;
  transition: transform 0.16s ease;
}

.contributor-link:hover {
  transform: translateY(-2px);
}

.contributor-avatar {
  border: 1px solid var(--ani-border);
}

.contributor-img {
  display: block !important;
  width: 100% !important;
  height: 100% !important;
  margin: 0 !important;
  border-radius: 50% !important;
  object-fit: cover !important;
}
</style>
