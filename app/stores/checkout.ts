import { computed, ref, type ComputedRef, type Ref } from "vue";
import { defineStore } from "pinia";
import { useCheckout } from "@/composables/api/useCheckout";
import type { ProductType } from "@/types/ProductType";

import type {
	CheckoutStateType,
	CheckoutDeliveryType,
	CheckoutPaymentType
} from "@/types/CheckoutType";

const DEFAULT_DELIVERY: CheckoutDeliveryType = {
	address: null,
	city: null,
	state: null,
	zipcode: null
};

const DEFAULT_PAYMENT: CheckoutPaymentType = {
	holderName: null,
	cardNumber: null,
	expiryDate: null,
	cvv: null
};

export const useCheckoutStore = defineStore("checkout", () => {
	const {items, addItem, removeItemByProduct, updateItemQuantity, clear: clearCart} = useCart()
	const checkoutState: Ref<CheckoutStateType> = ref<CheckoutStateType>("delivery");
	const checkoutProducts: ComputedRef<ProductType[]> = computed(() => items.value ?? []);
	const checkoutDelivery: Ref<CheckoutDeliveryType> = ref<CheckoutDeliveryType>(DEFAULT_DELIVERY);
	const checkoutPayment: Ref<CheckoutPaymentType> = ref<CheckoutPaymentType>(DEFAULT_PAYMENT);
	const processing: Ref<boolean> = ref<boolean>(false);
	const processed: Ref<boolean> = ref<boolean>(false);
	const error: Ref<string | null> = ref<string | null>(null);
	const { checkoutCompletePurchase, isCheckoutLoading, isSuccess, error: checkoutError } = useCheckout();

	const checkoutQuantity: ComputedRef<number> = computed<number>(() => {
		return checkoutProducts.value.reduce((sum, product) => sum + (product.quantity ?? 1), 0);
	});

	async function addProductToCart(product: ProductType) {
		addItem(product);
	}

	async function removeProductFromCart(product: ProductType) {
		removeItemByProduct(product);
	}

	async function updateProductQuantity(product: ProductType, quantity: number) {
		updateItemQuantity(product, quantity);
	}

	async function completePurchase() {
		processing.value = true;
		await checkoutCompletePurchase(checkoutProducts.value);
		if (checkoutError.value) {
			error.value = checkoutError.value;
			processing.value = false;
			return;
		}
		processing.value = false;
		processed.value = !!isSuccess.value;
	}

	async function finalizeCheckout() {
		clearCart();
		checkoutState.value = "delivery";
		processed.value = false;
	}

	async function setCheckoutDelivery(delivery: CheckoutDeliveryType) {
		checkoutDelivery.value = delivery;
	}

	async function setCheckoutPayment(payment: CheckoutPaymentType) {
		checkoutPayment.value = payment;
	}

	async function changeCheckoutState(state: CheckoutStateType) {
		checkoutState.value = state;
	}

	return {
		processing,
		processed,
		error,
		checkoutState,
		checkoutDelivery,
		checkoutPayment,
		checkoutProducts,
		checkoutQuantity,
		changeCheckoutState,
		setCheckoutDelivery,
		setCheckoutPayment,
		addProductToCart,
		removeProductFromCart,
		updateProductQuantity,
		completePurchase,
		finalizeCheckout
	};
});
