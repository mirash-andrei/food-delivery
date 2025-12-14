import httpClient from "../../../http";
import type { ResponseType } from "@/types/ResponseType";
import type { ProductType } from "@/types/ProductType";

export function useProduct() {
	const products = ref<ProductType[] | null>(null);
	const suggestedProducts = ref<ProductType[] | null>(null);
	const product = ref<ProductType | null>(null);

	const isProductsLoading = ref<boolean>(false);
	const isSuggestedLoading = ref<boolean>(false);
	const isProductLoading = ref<boolean>(false);
	const error = ref<string | null>(null);

	const getAllProducts = async (): Promise<void> => {
		isProductsLoading.value = true;
		error.value = null;
		try {
			const { data } = await httpClient.get<ResponseType<ProductType[]>>("/products");
			products.value = data;
		} catch (err: any) {
			error.value = err?.message || "Не удалось загрузить товары";
			products.value = [];
		} finally {
			isProductsLoading.value = false;
		}
	};

	const getSuggestedProducts = async (): Promise<void> => {
		isSuggestedLoading.value = true;
		error.value = null;
		try {
			const { data } = await httpClient.get<ResponseType<ProductType[]>>("/suggested/products");
			suggestedProducts.value = data;
		} catch (err: any) {
			error.value = err?.message || "Не удалось загрузить рекомендации";
			suggestedProducts.value = [];
		} finally {
			isSuggestedLoading.value = false;
		}
	};

	const getProductBySlug = async (slug: string): Promise<void> => {
		isProductLoading.value = true;
		error.value = null;
		try {
			const { data } = await httpClient.get<ResponseType<ProductType>>(`/products/${slug}`);
			product.value = data;
		} catch (err: any) {
			error.value = err?.message || "Не удалось загрузить товар";
			product.value = null;
		} finally {
			isProductLoading.value = false;
		}
	};

	return {
		products,
		suggestedProducts,
		product,
		isProductsLoading,
		isSuggestedLoading,
		isProductLoading,
		error,
		getAllProducts,
		getSuggestedProducts,
		getProductBySlug
	};
}


