<template>
	<div class="ingredients">
    <h3 class="title">Состав</h3>
    <div class="list-wrapper">
      <span class="title large">Ингредиенты</span>
      <ul class="list">
        <li v-for="ingredient of ingredients" :key="ingredient">
          <Icon name="icons:arrow_forward" class="icon" />
          <span class="text">{{ ingredient }}</span>
        </li>
      </ul>
    </div>
	</div>
</template>

<script setup lang="ts">
type Props = {
  ingredients: string[]
}
defineProps<Props>();
</script>

<style lang="scss" scoped>
.title {
  margin-bottom: 12px;
}
.ingredients {
	width: 100%;
	display: flex;
  flex-direction: column;

	.group {
		display: flex;
		flex-direction: column;
		gap: $gutter-desktop;

		.item {
			display: flex;
			align-items: center;

			.line {
				display: flex;
				flex-direction: column;
				align-items: flex-end;

				span {
					margin: 5px 10px;
					color: $text-secondary;
					white-space: nowrap;
				}

				img {
					width: 142px;
				}
			}

			.image {
				display: flex;
				align-items: center;
				justify-content: center;
				border-radius: 20px;
				width: 137px;
				height: 137px;
				background-color: $background-accent;

				img {
					width: 98px;
					height: 98px;
				}
			}
		}
	}

	.list-wrapper {
		display: flex;
		flex-direction: column;
		gap: $gap-desktop;

		.title {
			display: none;
			color: $text-primary;
		}

		.list {
			list-style: none;
			display: flex;
			flex-direction: column;
			gap: $gap-desktop;

			li {
				display: flex;
				align-items: center;

				.icon {
					display: none;
				}

				.text {
					color: $text-secondary;
				}
			}
		}
	}

	@include mediaQuery($breakpoint-mobile) {
		background-color: $background-primary;
		border: 1px solid $divider;
		border-radius: $controller-radius;
		padding: $controller-padding;

		.group {
			display: none;
		}

		.list-wrapper {
			gap: $gap-mobile;

			.title {
				display: block;
			}

			.list {
				align-items: flex-start;
				gap: $gap-text-mobile;

				li {
					.icon {
						display: block;
						fill: $text-accent;
						color: $text-accent;
						width: 20px;
						height: 20px;
						margin-right: 5px;
					}

					.text {
						color: $text-secondary;
					}
				}
			}
		}
	}
}
</style>
