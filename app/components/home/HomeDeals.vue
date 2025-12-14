<template>
	<div class="deals">
		<div class="header">
			<h2 class="title">Вкусные блюда с отличными предложениями</h2>
			<Button model="flat" @click="browserClicked">перейти к меню</Button>
		</div>
		<GridCards v-if="safeProducts.length">
			<NuxtLink
				v-for="product in safeProducts"
				:key="product.id"
				:to="`/product/${product.slug}`">
				<Card :product="product" model="block" />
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

const router = useRouter()

const browserClicked = () => {
	router.push('/menu')
}
</script>

<style lang="scss" scoped>
.deals {
	width: 100%;
	display: flex;
	flex-direction: column;
	gap: $gutter-desktop;

	.header {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;

		.title {
			color: $text-primary;
		}
	}

	@include mediaQuery($breakpoint-mobile) {
		gap: $gutter-mobile;

		.header {
			flex-direction: column;
			justify-content: center;

			button {
				display: none;
			}
		}
	}
}
</style>
