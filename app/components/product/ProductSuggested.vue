<template>
	<div class="products">
		<h2 class="title">Вам может понравится</h2>
		<GridCards>
			<NuxtLink
				v-for="product of products"
				:key="product.id"
				:to="`/product/${product.slug}`">
				<Card model="standard" :product="product" />
			</NuxtLink>
		</GridCards>
	</div>
</template>

<script setup lang="ts">
type Props = {
  products: ProductType[]
}
defineProps<Props>();
</script>

<style lang="scss" scoped>
.products {
	width: 100%;
	display: flex;
	flex-direction: column;
	gap: $gutter-desktop;

	.title {
		color: $text-primary;
	}

	@include mediaQuery($breakpoint-mobile) {
		gap: $gutter-mobile;

		.title {
			text-align: center;
		}
	}
}
</style>
