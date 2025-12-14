import httpClient from "../../../http";
import type { ResponseType } from "@/types/ResponseType";
import type { ProductType } from "@/types/ProductType";

export function useCheckout() {
	const isCheckoutLoading = ref<boolean>(false);
	const error = ref<string | null>(null);
	const isSuccess = ref<boolean>(false);

	const checkoutCompletePurchase = async (products: ProductType[]): Promise<void> => {
		isCheckoutLoading.value = true;
		error.value = null;
		isSuccess.value = false;
		try {
			await httpClient.post<ResponseType<void>>("/purchase", products);
			isSuccess.value = true;
		} catch (err: any) {
			error.value = err?.message || "Не удалось завершить покупку";
		} finally {
			isCheckoutLoading.value = false;
		}
	};

	return {
		isCheckoutLoading,
		isSuccess,
		error,
		checkoutCompletePurchase
	};
}


