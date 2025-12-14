import { ref, type Ref } from "vue";
import { defineStore } from "pinia";
import type { ListType } from "@/types/ListType";

const SORT_LIST: ListType[] = [
	{
		id: "relevant",
		name: "популярности",
		icon: "sort"
	},
	{
		id: "alpha",
		name: "А-Я",
		icon: "alpha"
	},
	{
		id: "price",
		name: "цена",
		icon: "money"
	},
	{
		id: "calories",
		name: "каллории",
		icon: "calories"
	},
	{
		id: "category",
		name: "категории",
		icon: "category"
	},
	{
		id: "review",
		name: "отзывам",
		icon: "star"
	}
];

const DEFAULT_SORT: ListType = SORT_LIST[0];

export const useMenuStore = defineStore("menu", () => {
	const sortList: Ref<ListType[]> = ref<ListType[]>(SORT_LIST);
	const preferredSort: Ref<ListType> = ref<ListType>(DEFAULT_SORT);
	const searchKeyword: Ref<string> = ref<string>(null);

	async function setPreferredSort(id: string) {
		preferredSort.value = SORT_LIST.find((item) => item.id === id) || DEFAULT_SORT;
	}

	async function setKeyword(word: string) {
		searchKeyword.value = word;
	}

	return {
		sortList,
		preferredSort,
		searchKeyword,
		setPreferredSort,
		setKeyword
	};
});
