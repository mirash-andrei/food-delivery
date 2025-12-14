<template>
	<div class="main">
    <Section v-if="checkoutProducts.length === 0">
      <CheckoutHeroEmpty />
    </Section>
    <template v-else>
      <Section class="ignore-on-mobile" :accent="true">
        <CheckoutHero />
      </Section>
      <Section>
        <CheckoutLayout>
          <template #products>
            <CheckoutProductsList :products="checkoutProducts">
              <CheckoutProduct
                  v-for="(product, index) of checkoutProducts"
                  :key="getProductKey(product, index)"
                  :product="product"
                  @remove-product-click="removeProductFromCart"
                  @update-quantity-click="updateProductQuantity" />
            </CheckoutProductsList>
          </template>

          <template #summary>
            <CheckoutSummary :products="checkoutProducts" />

            <CheckoutDelivery
                v-if="checkoutState === 'delivery'"
                :checkoutDelivery="checkoutDelivery"
                @delivery-submit="deliverySubmitted" />

            <CheckoutPayment
                v-if="checkoutState === 'payment'"
                :checkoutPayment="checkoutPayment"
                @payment-submit="paymentSubmitted"
                @update-delivery-click="updateDeliveryClicked" />
          </template>
        </CheckoutLayout>
      </Section>
      <Modal :show="confirm" :lock="processing || processed" @close-click="paymentAborted">
        <CheckoutProcessing
            v-if="processing || processed"
            :processed="processed"
            @finalize-checkout-click="finalizeCheckoutClicked" />

        <CheckoutComplete
            v-if="!processing && !processed"
            :products="checkoutProducts"
            :checkoutDelivery="checkoutDelivery"
            :checkoutPayment="checkoutPayment"
            @complete-purchase-click="completePurchaseClicked"
            @cancel-purchase-click="cancelPurchaseClicked" />
      </Modal>
    </template>
	</div>
</template>

<script setup lang="ts">
import CheckoutHeroEmpty from "~/components/checkout/CheckoutHeroEmpty.vue";

useHead({
	titleTemplate: () => `Restaurant - Checkout ${checkoutQuantity.value}`
});

const confirm: Ref<boolean> = ref<boolean>(false);
const router = useRouter()
const checkoutStore = useCheckoutStore();

const {
	checkoutState,
	checkoutDelivery,
	checkoutPayment,
	checkoutProducts,
	checkoutQuantity,
	processing,
	processed } = storeToRefs(checkoutStore);

const {
	removeProductFromCart,
	updateProductQuantity,
	setCheckoutDelivery,
	setCheckoutPayment,
	changeCheckoutState,
	completePurchase,
	finalizeCheckout } = checkoutStore;

const getProductKey = (product: ProductType, index: number): string => {
	// Создаем уникальный ключ на основе id и additionals
	const additionalsKey = product.additionals
		?.filter(a => a.quantity > 0)
		.map(a => `${a.id}:${a.quantity}`)
		.sort()
		.join(',') || '';
	return `${product.id}-${index}-${additionalsKey}`;
};

const deliverySubmitted = (delivery: CheckoutDeliveryType) => {
	setCheckoutDelivery(delivery);
	changeCheckoutState('payment');
}

const paymentSubmitted = (payment: CheckoutPaymentType) => {
	setCheckoutPayment(payment)
	confirm.value = true;
}

const paymentAborted = () => {
	confirm.value = false;
}

const updateDeliveryClicked = () => {
	changeCheckoutState('delivery');
}

const cancelPurchaseClicked = () => {
	confirm.value = false;
}

const completePurchaseClicked = () => {
	completePurchase();
}

const finalizeCheckoutClicked = () => {
	confirm.value = false
	setTimeout(() => {
		finalizeCheckout();
		router.push('/orders');
	}, 200);
}

watch(
	() => checkoutQuantity.value,
	() => {
		if (checkoutQuantity.value === 0) {
			router.push('/menu')
		}
	}
)
</script>

<style lang="scss" scoped>
.main {
	width: 100%;

	@include mediaQuery($breakpoint-mobile) {
		.ignore-on-mobile {
			display: none;
		}
	}
}
</style>
