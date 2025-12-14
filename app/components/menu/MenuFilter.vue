<template>
	<div class="filter-wrapper">
		<div class="filter">
			<h3 class="title">Чего вам хочется сегодня?</h3>
			<div class="search">
				<Input
					icon="search"
					placeholder="поиск по продуктам..."
					:value="searchKeyword"
					@input="searchChanged" />
			</div>
			<div class="separator"></div>
			<div class="sort">
				<DropDown :list="sortList" :selected="selectedSort" @select="sortSelected" />
			</div>
		</div>
		<div class="categories">
			<GridCategory>
				<button @click="categorySelected()" v-if="categories?.length > 0">
					<Category direction="horizontal" :selected="!selectedCategory" />
				</button>
				<button
					v-for="category of categories"
					:key="category.id"
					@click="categorySelected(category.id)">
					<Category
						:category="category"
						direction="horizontal"
						:selected="selectedCategory?.id === category.id" />
				</button>
			</GridCategory>
		</div>
	</div>
</template>

<script setup lang="ts">
type Props = {
  categories: CategoryType[];
  sortList: ListType[];
  selectedSort: ListType;
  selectedCategory: CategoryType;
  searchKeyword: string;
}
defineProps<Props>();

const emit = defineEmits({
	'sort-select'(id: string) { return id },
	'search-change'(value: string) { return value },
	'category-select'(id?: string) { return id }
});

const sortSelected = (id: string) => {
	emit("sort-select", id);
};

const searchChanged = (value: string) => {
	emit("search-change", value);
};

const categorySelected = (id?: string) => {
	emit("category-select", id);
};
</script>

<style lang="scss" scoped>
.filter-wrapper {
	display: flex;
	flex-direction: column;
	gap: $gap-desktop;

	.filter {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: $gap-desktop;

		.title {
			display: flex;
			align-items: center;
			color: $text-primary;
			height: 48px;
			border-left: 5px solid $primary-color;
			padding-left: 20px;
		}

		.search {
			width: 410px;
		}

		.separator {
			flex: 1;
		}

		.sort {
			width: 280px;
		}

		.categories {
			margin-top: $gap-desktop;
		}
	}

	@include mediaQuery($breakpoint-mobile) {
		gap: $gap-mobile;

		.filter {
			gap: unset;

			.title {
				display: none;
			}

			.search {
				width: 80%;
			}

			.separator {
				display: none;
			}

			.sort {
				width: unset;
			}

			.categories {
				margin-top: $gap-mobile;
			}
		}
	}
}
</style>
