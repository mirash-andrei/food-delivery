import httpClient from "../../../http";
import type { ResponseType } from "@/types/ResponseType";
import type { ProductType } from "@/types/ProductType";

export function useDeal() {
	// deals
	const deals = ref<ProductType[] | null>(null);
	const isDealsLoading = ref<boolean>(false);

	// specials
	const specialProducts = ref<ProductType[] | null>(null);
	const isSpecialLoading = ref<boolean>(false);

	// experiences
	const experienceProducts = ref<ProductType[] | null>(null);
	const isExperienceLoading = ref<boolean>(false);

	// single items
	const dailyProduct = ref<ProductType | null>(null);
	const isDailyLoading = ref<boolean>(false);

	const highlightedProduct = ref<ProductType | null>(null);
	const isHighlightedLoading = ref<boolean>(false);

	const getProductsDeals = async (): Promise<void> => {
		isDealsLoading.value = true;
		try {
			const { data } = await httpClient.get<ResponseType<ProductType[]>>("/deals");
			deals.value = data;
		} finally {
			isDealsLoading.value = false;
		}
	};

	const getSpecialProducts = async (): Promise<void> => {
		isSpecialLoading.value = true;
		try {
			const { data } = await httpClient.get<ResponseType<ProductType[]>>("/deals/special");
			specialProducts.value = data;
		} finally {
			isSpecialLoading.value = false;
		}
	};

	const getProductsExperience = async (): Promise<void> => {
		isExperienceLoading.value = true;
		try {
			const { data } = await httpClient.get<ResponseType<ProductType[]>>("/deals/experience");
			experienceProducts.value = data;
		} finally {
			isExperienceLoading.value = false;
		}
	};

	const getDailyProduct = async (): Promise<void> => {
		isDailyLoading.value = true;
		try {
			const { data } = await httpClient.get<ResponseType<ProductType>>("/deals/daily");
			dailyProduct.value = data;
		} finally {
			isDailyLoading.value = false;
		}
	};

	const getHighlightedProduct = async (): Promise<void> => {
		isHighlightedLoading.value = true;
		try {
			const { data } = await httpClient.get<ResponseType<ProductType>>("/deals/highlighted");
			highlightedProduct.value = data;
		} finally {
			isHighlightedLoading.value = false;
		}
	};

	return {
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
	};
}


