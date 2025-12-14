<template>
	<section class="section" :class="{ accent: accent }">
		<Container
			class="content"
			:gutter="gutter"
			:ignoreMobileGutter="ignoreMobileGutter"
			:ignoreTopGutter="ignoreTopGutter"
			:ignoreBottomGutter="ignoreBottomGutter">
			<div class="shape" v-if="image">
				<img :src="image" alt="Shape" />
			</div>
			<slot></slot>
		</Container>
	</section>
</template>

<script setup lang="ts">
import {useShape} from  '@/composables/useShape';

type ShapeType = "branch" | "garlic" | "leaf";
type Props = {
  accent: boolean;
  shape: ShapeType;
  gutter: boolean;
  ignoreMobileGutter: boolean;
  ignoreTopGutter: boolean;
  ignoreBottomGutter: boolean;
}
const {gutter = true, ignoreBottomGutter = false, ignoreTopGutter = false, ignoreMobileGutter = false, shape} = defineProps<Props>();

const shapeImage = useShape()
const image = shapeImage.asset(shape)

</script>

<style lang="scss" scoped>
.section {
	width: 100%;
	background-color: $background-primary;
	display: flex;
	justify-content: center;

	.content {
		position: relative;
		display: flex;
		flex-direction: column;

		.shape {
			position: absolute;
			z-index: $position-index-shapes;
			top: 30px;
			right: 0px;
			height: 160px;
			width: auto;
			pointer-events: none;

			img {
				height: 100%;
				width: auto;
			}
		}
	}

	&.accent {
		background-color: $background-accent;
	}
}
</style>
