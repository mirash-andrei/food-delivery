<template>
	<div class="extra-items">
		<div class="summary">
			<span class="subtitle">Максимум {{ maxAdditionals }} позиций</span>
			<h2 class="title">Хотите добавить <br />дополнительные позиции?</h2>
			<p class="description">
				Наши повара рекомендуют эти дополнительные позиции, чтобы усилить вкус и дополнить блюдо.
			</p>
		</div>

		<div class="extras">
			<div class="header">
				<span class="title large">Дополнительно</span>
				<span class="subtitle">до {{ maxAdditionals }} позиций</span>
			</div>

			<ul class="list">
				<template v-for="(additional, index) of additionals" :key="additional.id">
					<li class="item">
						<div class="details">
							<span class="product">{{ additional.name }}</span>
							<span class="description">{{ additional.description }}</span>
              <span class="price">{{ format.currency(additional.price) }}</span>
						</div>
						<Incremental
							:quantity="additional.quantity"
							:limit="additional.limit"
							:lock="total === maxAdditionals"
							@increment-click="(value: number) => incrementClicked(additional.id, value)" />
					</li>
					<li class="item" v-if="index < additionals.length - 1">
						<div class="separator" />
					</li>
				</template>
			</ul>
		</div>
	</div>
</template>

<script setup lang="ts">
type Props = {
  additionals: ProductAdditionalType[],
  maxAdditionals: number
}
const {additionals, maxAdditionals} = defineProps<Props>();

const emit = defineEmits(['extra-item-click']);

const format = useFormat();

const total: ComputedRef<number> = computed<number>(() => {
	return additionals.reduce(
		(accumulator, currentValue) => accumulator + currentValue.quantity,
		0
	);
});

const incrementClicked = (id: string, value: number) => {
	const additional = additionals.find((item) => item.id === id);
	additional.quantity = additional.quantity + value;

	emit("extra-item-click", [...additionals]);
};
</script>

<style lang="scss" scoped>
.extra-items {
	width: 100%;
	display: flex;
	justify-content: space-between;

	.summary {
		width: 535px;

		.subtitle {
			color: $text-accent;
		}

		.title {
			color: $text-primary;
		}

		.description {
			color: $text-secondary;
			margin-top: $gap-text-desktop;
		}
	}

	.extras {
		width: 470px;
		display: flex;
		flex-direction: column;

		.header {
			display: none;
		}

		.list {
			list-style: none;
			display: flex;
			flex-direction: column;
			gap: $gap-desktop;

			.item {
				display: flex;
				align-items: center;
				justify-content: space-between;

				.separator {
					height: 1px;
					width: 100%;
					background-color: $divider;
				}

				.details {
					display: flex;
					flex-direction: column;
					gap: calc($gap-text-desktop / 2);

					.price {
						color: $text-accent;
					}

					.product {
						color: $text-primary;
					}

					.description {
						color: $text-secondary;
					}
				}
			}
		}
	}

	@include mediaQuery($breakpoint-mobile) {
		flex-direction: column;

		background-color: $background-primary;
		border: 1px solid $divider;
		border-radius: $controller-radius;
		padding: $controller-padding;

		.summary {
			display: none;
		}

		.extras {
			width: 100%;
			gap: $gap-mobile;

			.header {
				display: flex;
				justify-content: space-between;
				align-items: center;

				.title {
					color: $text-primary;
				}

				.subtitle {
					color: $text-accent;
				}
			}

			.list {
				gap: $gap-mobile;

				.item {
					display: flex;
					align-items: center;
					justify-content: space-between;

					.details {
						gap: calc($gap-text-mobile / 2);
					}
				}
			}
		}
	}
}
</style>
