<template>
	<div class="categories">
		<div class="header">
			<h2 class="title">Ассортимент, разделённый <strong>по категориям</strong></h2>
			<p class="description large space">
				Еда и напитки распределены по категориям в соответствии с их питательной ценностью и ингредиентами.
			</p>
		</div>

		<GridCategory>
			<button
				v-for="category of categories"
				:key="category.id"
				@click="() => categoryClicked(category.id)">
				<Category :category="category" direction="vertical" />
			</button>
		</GridCategory>
	</div>
</template>

<script setup lang="ts">
type Props = {
  categories: CategoryType[]
}
defineProps<Props>();
const emit = defineEmits(["category-click"]);

const categoryClicked = (id: string) => {
	emit("category-click", id);
};
</script>

<style lang="scss" scoped>
.categories {
	width: 100%;
	display: flex;
	flex-direction: column;
	gap: $gutter-desktop;

	.header {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;

		.title {
			color: $text-primary;
			width: 45%;

			strong {
				color: $text-accent;
				font-weight: inherit;
			}
		}

		.description {
			color: $text-secondary;
			width: 40%;
		}
	}

	@include mediaQuery($breakpoint-mobile) {
		gap: $gutter-mobile;

		.header {
			flex-direction: column;

			.title {
				width: 100%;
				text-align: center;
				margin-bottom: $gap-text-mobile;
			}

			.description {
				width: 100%;
				text-align: center;
			}
		}
	}
}
</style>
