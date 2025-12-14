<template>
	<div class="card">
		<div class="header">
			<span class="badge">{{ format.currency(product.price, 0) }}</span>
			<CardImage class="image" :product="product" />
		</div>
		<div class="details">
			<h3 class="title">{{ product.name }}</h3>
			<p class="description">{{ product.description }}</p>
		</div>
	</div>
</template>

<script setup lang="ts">
import {useFormat} from '@/composables/useFormat'
type Props = {
  product: ProductType
}
defineProps<Props>();
const format = useFormat();
</script>

<style lang="scss" scoped>
.card {
	cursor: pointer;
	width: 100%;
	min-height: 400px;
  height: 100%;
	display: flex;
	flex-direction: column;
	align-items: center;
	background: $background-primary;
  box-shadow: 0 0 #0000,0 0 #0000,0 5px 20px #00000012;
	border-radius: $controller-radius;

	.header {
		width: 100%;
		position: relative;
		display: flex;
		flex-direction: column;

		.badge {
			position: absolute;
			top: 10px;
			left: 10px;
			width: 80px;
			height: 40px;
			display: flex;
			justify-content: center;
			align-items: center;
			background-color: $primary-color;
			border-radius: $controller-radius;
			color: $text-light;
		}

		.image {
			width: 100%;
      height: 260px;
			object-fit: cover;
			border-top-left-radius: $controller-radius;
			border-top-right-radius: $controller-radius;
		}
	}

	.details {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: $controller-gap;
		padding: $controller-padding;

		.title {
			color: $text-primary;
			text-align: center;
		}

		.description {
			color: $text-secondary;
			text-align: center;
		}
	}

	&:hover {
		opacity: 0.8;
	}

	@include mediaQuery($breakpoint-mobile) {
		width: 230px;
		height: 300px;
	}
}
</style>
