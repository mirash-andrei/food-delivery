<template>
	<div class="highlight">
		<div class="image">
      <NuxtImg src="delivery.png" alt="Доставка" />
		</div>
		<div class="details">
			<div class="header">
				<h2 class="title">Вы заказываете — мы доставляем!</h2>
				<p class="description">
					Вам не нужно выходить из дома — мы сами к вам приедем.
					<br />
					Бесплатная доставка при заказе от 2000 ₽.
				</p>
			</div>
			<Button class="button" @click="browserClicked">перейти к меню</Button>
		</div>
	</div>
</template>

<script setup lang="ts">
const router = useRouter()

const browserClicked = () => {
	router.push('/menu')
}
</script>

<style lang="scss" scoped>
.highlight {
	width: 100%;
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin: 0 auto;

	.image {
		width: auto;
		height: 500px;

		img {
			width: auto;
			height: 100%;
		}
	}

	.details {
		display: flex;
		flex-direction: column;
		gap: $gap-desktop;

		.header {
			display: flex;
			flex-direction: column;
			gap: $gap-text-desktop;

			.title {
				color: $text-primary;
			}

			.description {
				color: $text-secondary;
				line-height: 160%;
			}
		}
	}

	@include mediaQuery($breakpoint-mobile) {
		flex-direction: column;
		gap: $gap-mobile;

		.image {
			width: 50%;
			height: auto;

			img {
				width: 100%;
				height: auto;
			}
		}

		.details {
			width: 100%;
			gap: $gap-mobile;
			align-items: center;

			.header {
				gap: $gap-text-mobile;
				align-items: center;
			}

			.description {
				text-align: center;

				br {
					display: none;
				}
			}
		}
	}
}
</style>
