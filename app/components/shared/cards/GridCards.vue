<template>
	<div class="grid" :class="{ single: single }">
		<slot></slot>
	</div>
</template>

<script setup lang="ts">
type Props = {
  single: boolean
}
defineProps<Props>();
</script>

<style lang="scss" scoped>
.grid {
	width: 100%;
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: $gap-desktop;

	&.single {
		display: flex;
		justify-content: flex-start;
		flex-direction: column;
	}

	@include mediaQuery($breakpoint-mobile) {
		display: flex;
		justify-content: flex-start;
		flex-wrap: nowrap;
		gap: $gap-mobile;
		width: 100vw;
		padding: 0 $screen-margin-mobile;
		margin-left: -$screen-margin-mobile;
		overflow-x: auto;

		&::-webkit-scrollbar {
			display: none;
		}
	}
}
</style>
