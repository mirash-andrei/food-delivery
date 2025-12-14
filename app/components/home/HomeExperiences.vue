<template>
	<div class="experiences">
		<h2 class="title">Это не просто еда — это впечатление</h2>
		<GridCards v-if="safeProducts.length">
			<NuxtLink
				v-for="product in safeProducts"
				:key="product.id"
				:to="`/product/${product.slug}`">
				<Card :product="product" model="standard" />
			</NuxtLink>
		</GridCards>
	</div>
</template>

<script setup lang="ts">
type Props = {
  products: (ProductType | null | undefined)[] | null | undefined
}
const {products} = defineProps<Props>();

const safeProducts = computed<ProductType[]>(() => {
	return (products ?? []).filter(Boolean) as ProductType[];
});
</script>

<style lang="scss" scoped>
.experiences {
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
