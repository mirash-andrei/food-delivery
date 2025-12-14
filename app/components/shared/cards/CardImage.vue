<template>
	<img :src="productImage.asset(product.image)" :alt="product.name" />
</template>

<script setup lang="ts">
type Props = {
  product: ProductType
}
defineProps<Props>();

const productImage = useAsset();

</script>
