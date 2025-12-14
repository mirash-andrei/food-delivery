<template>
	<CategoryVertical :category="category" :selected="selected" v-if="direction === 'vertical'" />
	<CategoryHorizontal
		:category="category"
		:selected="selected"
		v-else-if="direction === 'horizontal'" />
	<span v-else>Категория не найдена</span>
</template>

<script setup lang="ts">
type CategoryDirection = "vertical" | "horizontal";
type Props = {
  category: CategoryType;
  selected: boolean;
  direction: CategoryDirection;
}
const {direction = "vertical"} = defineProps<Props>();

</script>
