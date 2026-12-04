<!-- Tab bar that picks which <Choosable> blocks of the same type are shown. -->
<template>
  <div class="pulumi-chooser" role="tablist">
    <button
      v-for="opt in list"
      :key="opt"
      type="button"
      role="tab"
      :aria-selected="current === opt"
      :class="{ active: current === opt }"
      @click="select(type, opt)"
    >{{ LABELS[opt] || opt }}</button>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { LABELS, loadSelection, select, selection, splitList } from '../chooser'

const props = defineProps<{ type: string; options: string }>()
const list = computed(() => splitList(props.options))
const current = computed(() => selection[props.type])

onMounted(() => {
  loadSelection()
  // The remembered choice may not be offered on this page (e.g. options="csharp,fsharp").
  if (!list.value.includes(selection[props.type]) && list.value.length) select(props.type, list.value[0], false)
})
</script>
