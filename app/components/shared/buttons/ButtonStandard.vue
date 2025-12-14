<template>
	<button class="button">
		<Icon class="icon" :name="`icons:${icon}`" v-if="icon" />
		<span class="text">
			<slot></slot>
		</span>
	</button>
</template>

<script setup lang="ts">
type Props = {
  icon?: string
}
defineProps<Props>();
</script>

<style lang="scss" scoped>
.button {
	cursor: pointer;
	width: 280px;
	height: $controller-height;
	padding: 0 $controller-padding;
	border-radius: $controller-radius;
	border: 1px solid $button-color;
	background-color: $button-color;
	display: flex;
	justify-content: center;
	align-items: center;
	gap: $controller-gap;
	text-transform: uppercase;

	&:hover {
		opacity: 0.8;
	}

	&:disabled {
		cursor: default;
		opacity: 0.5;
	}

	.icon {
		width: 24px;
		height: 24px;
		fill: $text-light;
		color: $text-light;
	}

	.text {
		line-height: 100%;
		font-weight: 500;
		color: $text-light;
	}

	@include mediaQuery($breakpoint-mobile) {
		width: 80%;
	}
}
</style>
