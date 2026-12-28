<script setup lang="ts">
// 开发者文档里的 ```mermaid 代码块，在浏览器端渲染成图。
import { onMounted, ref, watch } from 'vue';
import { useData } from 'vitepress';

const props = defineProps<{ code: string }>();
const { isDark } = useData();
const svg = ref('');
const source = decodeURIComponent(props.code);

let count = 0;
const id = `mermaid-${Math.random().toString(36).slice(2)}`;

async function render() {
  const { default: mermaid } = await import('mermaid');
  mermaid.initialize({ startOnLoad: false, theme: isDark.value ? 'dark' : 'default' });
  try {
    svg.value = (await mermaid.render(`${id}-${count++}`, source)).svg;
  } catch (error) {
    console.error(error);
  }
}

onMounted(render);
watch(isDark, render);
</script>

<template>
  <div v-if="svg" class="mermaid-diagram" v-html="svg" />
  <pre v-else class="mermaid-source">{{ source }}</pre>
</template>

<style scoped>
.mermaid-diagram { margin: 16px 0; overflow-x: auto; text-align: center; }
.mermaid-source { margin: 16px 0; overflow-x: auto; }
</style>
