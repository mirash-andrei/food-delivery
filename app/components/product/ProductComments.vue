<template>
	<div class="comments">
		<span class="subtitle large">Сообщите об этом нам и мы учтем ваши пожелания</span>
		<h2 class="title">Хотите что-то изменить?</h2>
		<textarea
			class="input"
			placeholder="Например: без лука"
			:value="comments"
			@input="commentsChanged" />
	</div>
</template>

<script setup lang="ts">
import type { InputHTMLAttributes } from 'vue';

type Props = {
  comments: string;
}

defineProps<Props>();
const emit = defineEmits(['comments-change']);

const commentsChanged = (event: Event) => {
	const target: InputHTMLAttributes = event.target as InputHTMLAttributes;
	emit("comments-change", target.value);
};
</script>

<style lang="scss" scoped>
.comments {
	width: 100%;
	border-radius: $controller-radius;
	padding: $gutter-desktop;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	background-color: $background-accent;

	.subtitle {
		color: $accent-color;
	}

	.title {
		color: $text-primary;
	}

	.input {
		margin-top: $gap-desktop;
		width: 800px;
		height: 110px;
		background-color: $background-primary;
		border-radius: $controller-radius;
		padding: $controller-padding;
		border: 0;
		color: $text-primary;
		resize: none;
	}

	@include mediaQuery($breakpoint-mobile) {
		padding: $gutter-mobile;

		.input {
			margin-top: $gap-mobile;
			width: 100%;
		}
	}
}
</style>
