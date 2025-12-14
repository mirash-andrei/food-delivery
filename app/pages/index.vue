<template>
	<div class="main">
		<Section :accent="true">
			<HomeHero />
		</Section>
		<Section shape="leaf">
			<HomeSpecials v-if="specialProducts" :products="specialProducts" />
		</Section>
		<Divider />
		<Section>
			<HomeCategories :categories="categories" @category-click="categoryClicked" />
		</Section>
		<Divider />

		<Section shape="garlic">
			<HomeDeals v-if="deals && deals.length" :products="deals" />
		</Section>

		<Section :accent="true" :ignoreBottomGutter="true">
			<HomeDelivery />
		</Section>

		<Section shape="branch">
			<HomeExperiences v-if="experienceProducts && experienceProducts.length" :products="experienceProducts" />
		</Section>
	</div>
</template>

<script setup lang="ts">
const dealStore = useDealStore()
const categoryStore = useCategoryStore()
const { specialProducts, deals, experienceProducts } = storeToRefs(dealStore)

const { loadSpecialProducts, loadProductsDeals, loadProductsExperience } = dealStore
const { loadCategories, setPreferredCategory } = categoryStore
await loadCategories();
await loadSpecialProducts();
await loadProductsDeals();
await loadProductsExperience();

const { categories } = storeToRefs(categoryStore)


const categoryClicked = (id: string) => {
	setPreferredCategory(id)
}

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
