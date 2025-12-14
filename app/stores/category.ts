import { ref, type Ref } from "vue";
import { defineStore } from "pinia";
import { useCategory } from "@/composables/api/useCategory";
import type { CategoryType } from "@/types/CategoryType";

export const useCategoryStore = defineStore("category", () => {
	const categories: Ref<CategoryType[]> = ref<CategoryType[]>([]);
	const preferredCategory: Ref<CategoryType> = ref<CategoryType>(null);
	const error: Ref<string> = ref<string>(null);
	const { getAllCategories, categories: categoriesRef, error: catError } = useCategory();

	async function loadCategories() {
		await getAllCategories();
		if (catError.value) {
			error.value = catError.value;
		}
		categories.value = categoriesRef.value || [];
	}

	async function setPreferredCategory(id: string) {
		preferredCategory.value = categories.value.find((category) => category.id === id);
	}

	return { categories, preferredCategory, loadCategories, setPreferredCategory };
});
