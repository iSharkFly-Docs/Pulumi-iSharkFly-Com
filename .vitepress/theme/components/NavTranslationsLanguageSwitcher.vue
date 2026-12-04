<script setup lang="ts">
// VitePress 2.0.0-alpha.21 起把 VPNavBarTranslations / VPNavScreenTranslations 合并成了 VPNavTranslations，
// 用 screen / menu 属性区分位置。这里按同样的属性分发到自定义的语言切换组件。
import NavBarLanguageSwitcher from './NavBarLanguageSwitcher.vue';
import NavScreenLanguageSwitcher from './NavScreenLanguageSwitcher.vue';

defineProps<{ screen?: boolean; menu?: boolean }>();
</script>

<template>
  <NavScreenLanguageSwitcher v-if="screen" />
  <!-- “…”菜单里不再重复显示：导航栏上的切换器从 768px 起一直可见。 -->
  <NavBarLanguageSwitcher v-else-if="!menu" />
</template>
