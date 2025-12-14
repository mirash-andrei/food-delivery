<template>
	<div class="error">
		<h1 class="title">Упс!</h1>
		<span class="subtitle large">Что-то пошло не так</span>
		<p class="description">
			Мы уже работаем над решением проблемы и исправим её как можно скорее.
			А пока вы можете вернуться и посмотреть другие товары.
		</p>
		<div class="image">
			<img src="@/assets/illustrations/error.svg?url" />
		</div>
		<Button @click="browserClicked">Перейти к меню</Button>
	</div>
</template>

<script setup lang="ts">
const emit = defineEmits(["redirect"]);

const browserClicked = () => {
	emit('redirect')
};
</script>

<style lang="scss" scoped>
.error {
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	gap: $gap-desktop;

	.title {
		color: $text-primary;
	}

	.subtitle {
		color: $text-primary;
		font-weight: 600;
	}

	.description {
		color: $text-primary;
	}

	.image {
		width: 400px;
		height: auto;

		img {
			width: 400px;
			height: auto;
		}
	}


	@include mediaQuery($breakpoint-mobile) {
		gap: $gap-mobile;

		.image {
			width: 100%;
		}
	}
}
</style>
