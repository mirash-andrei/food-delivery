<template>
	<div class="complete">
		<div class="block">
			<span class="title large">Итоги заказа</span>

			<div class="content">
				<Controller :half="true" label="Итоговая сумма">
					<span>
						<small class="cut" v-if="hasDiscount">
							{{ format.currency(previousCost) }}
						</small>
						{{ format.currency(productsCost) }}
					</span>
				</Controller>
				<Controller :half="true" label="Скидка">
					<span>{{ format.currency(discount) }}</span>
				</Controller>
			</div>
		</div>

		<div class="divider" />

		<div class="block">
			<span class="title large">Данные доставки</span>

			<div class="content">
				<Controller :half="true" label="Адрес">
					<span>{{ checkoutDelivery?.address }}</span>
				</Controller>

				<Controller :half="true" label="Город">
					<span>{{ checkoutDelivery?.city }}</span>
				</Controller>

				<Controller :half="true" label="Регион">
					<span>{{ checkoutDelivery?.state }}</span>
				</Controller>

				<Controller :half="true" label="Почтовый индекс">
					<span>{{ checkoutDelivery?.zipcode }}</span>
				</Controller>
			</div>
		</div>

		<div class="divider" />

		<div class="block">
			<span class="title large">Платёжные данные</span>

			<div class="content">
				<Controller :half="true" label="Имя на карте">
					<span>{{ checkoutPayment?.holderName }}</span>
				</Controller>

				<Controller :half="true" label="Номер карты">
					<span>{{ checkoutPayment?.cardNumber }}</span>
				</Controller>

				<Controller :half="true" label="Срок действия">
					<span>{{ checkoutPayment?.expiryDate }}</span>
				</Controller>

				<Controller :half="true" label="CVV">
					<span>{{ checkoutPayment?.cvv }}</span>
				</Controller>
			</div>
		</div>

		<div class="divider" />

		<div class="actions">
			<Button :disabled="processing" model="standard" @click="completePurchaseClicked">
				Подтвердить и оплатить
			</Button>

			<Button :disabled="processing" model="flat" @click="cancelPurchaseClicked"> Отмена </Button>
		</div>
	</div>
</template>

<script setup lang="ts">
type Props = {
  processing: boolean,
  products: ProductType[],
  checkoutDelivery: CheckoutDeliveryType,
  checkoutPayment: CheckoutPaymentType
}
const {products} = defineProps<Props>();

const emit = defineEmits(["complete-purchase-click", "cancel-purchase-click"]);

const format = useFormat();
const price = usePrice();

const productsCost: ComputedRef<number> = computed<number>(() =>
	price.getAllProductsCost(products)
);
const previousCost: ComputedRef<number> = computed<number>(() =>
	price.getAllPreviousProductsCost(products)
);
const discount: ComputedRef<number> = computed<number>(() =>
	price.getAllProductsDiscount(products)
);
const hasDiscount: ComputedRef<boolean> = computed<boolean>(() =>
	price.hasProductsDiscount(products)
);

const completePurchaseClicked = () => {
	emit("complete-purchase-click");
};

const cancelPurchaseClicked = () => {
	emit("cancel-purchase-click");
};
</script>

<style lang="scss" scoped>
.complete {
	width: 100%;
	display: flex;
	flex-direction: column;
	gap: $gap-desktop;

	.title {
		color: $text-primary;
		font-weight: 500;
	}

	.divider {
		width: 100%;
		height: 1px;
		background-color: $divider;
	}

	.block {
		display: flex;
		flex-direction: column;
		gap: $controller-gap;

		.content {
			display: flex;
			justify-content: space-between;
			flex-wrap: wrap;
			gap: $controller-gap;

			span {
				color: $text-primary;

				.cut {
					color: $text-secondary;
					text-decoration: line-through;
				}
			}
		}
	}

	.actions {
		display: flex;
		justify-content: space-between;
	}

	@include mediaQuery($breakpoint-mobile) {
		gap: $gap-mobile;

		.actions {
			button {
				width: 100%;
			}

			:not(:first-child) {
				display: none;
			}
		}
	}
}
</style>
