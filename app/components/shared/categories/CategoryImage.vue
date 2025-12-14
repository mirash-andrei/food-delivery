<template>
	<img :src="categoryImage.asset(category.id)" :alt="category.name" />
</template>

<script setup lang="ts">
import {useCategory} from "@/composables/useCategory";
type Props = {
  category: {
    id: string;
    name: string;
  };
};
defineProps<Props>();

const categoryImage = useCategory()

</script>
