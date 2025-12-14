<template>
	<div class="card">
		<CardImage class="image" :product="product" />
		<div class="block">
			<h3 class="title">{{ product.name }}</h3>
			<p class="description">{{ product.description }}</p>
			<div class="actions">
				<div class="cost">
          <span class="discount" v-if="product.previousPrice > 0">
						<span>{{ format.currency(product.previousPrice) }}</span>
					</span>
					<span class="price">{{ format.currency(product.price) }}</span>
				</div>
				<span class="badge">
					<small>Заказать</small>
				</span>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import {useFormat} from "@/composables/useFormat"
type Props = {
  product: ProductType
}
defineProps<Props>();
const format = useFormat();
</script>

<style lang="scss" scoped>
.card {
	cursor: pointer;
	position: relative;
	width: 100%;
	min-height: 400px;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: flex-end;

	background: $background-primary;
	border: 1px solid $divider;
	border-radius: $controller-radius;
	padding: $controller-padding;

	.image {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: $controller-radius;
	}

	.block {
		position: relative;
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: $controller-gap;

		background-color: $background-primary;
		border-radius: $controller-radius;
		padding: $controller-padding;

		.title {
			color: $text-primary;
			color: $text-primary;
		}

		.description {
			color: $text-secondary;
			color: $text-primary;
		}

		.actions {
			width: 100%;
			display: flex;
			justify-content: space-between;
			align-items: center;

			.cost {
				display: flex;
        flex-direction: column;
				align-items: flex-start;
				gap: $controller-gap;

				.price {
					color: $text-accent;
					font-weight: 500;
				}

				.discount {
					color: $text-secondary;
          span {
            font-size: 10px;
            text-decoration: line-through;
          }
				}
			}

			.badge {
				padding: 5px 10px;
				background-color: $accent-color;
				color: $text-light;
				border-radius: $controller-radius;
			}
		}
	}

	&:hover {
		opacity: 0.8;
		// border-color: transparent;
		// box-shadow: $box_elevation;
	}

	@include mediaQuery($breakpoint-mobile) {
		width: 230px;
		height: 300px;
	}
}
</style>
