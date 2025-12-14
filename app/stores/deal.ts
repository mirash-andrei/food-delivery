import { ref, type Ref } from "vue";
import { defineStore } from "pinia";
import { useDeal } from "@/composables/api/useDeal";

export const useDealStore = defineStore("deal", () => {
	const error: Ref<string> = ref<string>(null);

	const {
		deals,
		isDealsLoading,
		getProductsDeals,
		specialProducts,
		isSpecialLoading,
		getSpecialProducts,
		experienceProducts,
		isExperienceLoading,
		getProductsExperience,
		dailyProduct,
		isDailyLoading,
		getDailyProduct,
		highlightedProduct,
		isHighlightedLoading,
		getHighlightedProduct
	} = useDeal();

	async function loadProductsDeals() {
		try {
			error.value = null;
			await getProductsDeals();
		} catch (err: any) {
			error.value = err?.message || "Ошибка загрузки предложений";
		}
	}

	async function loadSpecialProducts() {
		try {
			error.value = null;
			await getSpecialProducts();
		} catch (err: any) {
			error.value = err?.message || "Ошибка загрузки специальных предложений";
		}
	}

	async function loadProductsExperience() {
		try {
			error.value = null;
			await getProductsExperience();
		} catch (err: any) {
			error.value = err?.message || "Ошибка загрузки товаров по опыту";
		}
	}

	return {
		error,
		deals,
		isDealsLoading,
		loadProductsDeals,
		specialProducts,
		isSpecialLoading,
		loadSpecialProducts,
		experienceProducts,
		isExperienceLoading,
		loadProductsExperience,
		dailyProduct,
		isDailyLoading,
		getDailyProduct,
		highlightedProduct,
		isHighlightedLoading,
		getHighlightedProduct
	};
});