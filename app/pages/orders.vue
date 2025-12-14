<template>
	<div class="orders">
		<Section>
			<div class="header">
				<h1 class="title">Ваши заказы</h1>
				<p class="subtitle">Спасибо за покупку! Ниже информация по вашему последнему заказу.</p>
			</div>
		</Section>

		<Section>
			<div class="content">
				<p v-if="!lastOrder || lastOrder.length === 0" class="empty">
					История заказов пуста. Перейдите в меню, чтобы оформить заказ.
				</p>
				<div v-else class="list">
					<CheckoutProductsList :products="lastOrder">
						<CheckoutProduct
							v-for="product of lastOrder"
							:key="product.id"
							:product="product"
							:readonly="true" />
					</CheckoutProductsList>
				</div>
				<div class="actions">
					<NuxtLink to="/menu">
						<Button>Вернуться в меню</Button>
					</NuxtLink>
				</div>
			</div>
		</Section>
	</div>
</template>

<script setup lang="ts">
import type { ProductType } from "@/types/ProductType";

const checkoutStore = useCheckoutStore();
const { lastOrder } = storeToRefs(checkoutStore) as unknown as {
	lastOrder: Ref<ProductType[]>;
};
</script>

<style scoped lang="scss">
.orders {
	width: 100%;

	.header {
		display: flex;
		flex-direction: column;
		gap: $gap-text-desktop;

		.title {
			color: $text-primary;
		}

		.subtitle {
			color: $text-secondary;
		}
	}

	.content {
		display: flex;
		flex-direction: column;
		gap: $gap-desktop;

		.empty {
			color: $text-secondary;
		}

		.actions {
			margin-top: $gap-desktop;
		}
	}
}
</style>


