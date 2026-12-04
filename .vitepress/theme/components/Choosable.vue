<!-- Content shown only while its value is selected in the <Chooser> of the same type. -->
<template>
  <component :is="inline ? 'span' : 'div'" v-show="visible" class="pulumi-choosable">
    <slot />
  </component>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { loadSelection, selection, splitList } from '../chooser'

const props = defineProps<{ type: string; values: string; inline?: boolean }>()
const visible = computed(() => splitList(props.values).includes(selection[props.type]))

onMounted(loadSelection)
</script>
