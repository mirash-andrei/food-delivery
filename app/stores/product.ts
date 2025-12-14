import { ref, type Ref } from "vue";
import { defineStore } from "pinia";
import { useProduct } from "@/composables/api/useProduct";
import type { ProductType } from "@/types/ProductType";

export const useProductStore = defineStore("product", () => {
	const preferredProduct: Ref<ProductType> = ref<ProductType>(null);
	const suggestedProducts: Ref<ProductType[]> = ref<ProductType[]>([]);
	const products: Ref<ProductType[]> = ref<ProductType[]>([]);
	const error: Ref<string> = ref<string>(null);
	const {
		getAllProducts,
		getProductBySlug,
		getSuggestedProducts,
		products: productsRef,
		product: productRef,
		suggestedProducts: suggestedProductsRef,
		error: productError
	} = useProduct();

	async function loadProducts() {
		await getAllProducts();
		if (productError.value) {
			error.value = productError.value;
			return;
		}
		products.value = productsRef.value || [];
	}

	async function loadPreferredProduct(slug: string) {
		await getProductBySlug(slug);
		if (productError.value) {
			error.value = productError.value;
			return;
		}
		preferredProduct.value = productRef.value;
	}

	async function loadSuggestedProducts() {
		await getSuggestedProducts();
		if (productError.value) {
			error.value = productError.value;
			return;
		}
		suggestedProducts.value = suggestedProductsRef.value || [];
	}

	return {
		preferredProduct,
		products,
		suggestedProducts,
		loadPreferredProduct,
		loadProducts,
		loadSuggestedProducts
	};
});
