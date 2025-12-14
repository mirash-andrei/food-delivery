import httpClient from "../../../http";
import type { ResponseType } from "@/types/ResponseType";
import type { CategoryType } from "@/types/CategoryType";

export function useCategory() {
	const categories = ref<CategoryType[] | null>(null);
	const isCategoriesLoading = ref<boolean>(false);
	const error = ref<string | null>(null);

	const getAllCategories = async (): Promise<void> => {
		isCategoriesLoading.value = true;
		error.value = null;
		try {
			const { data } = await httpClient.get<ResponseType<CategoryType[]>>("/categories");
			categories.value = data;
		} catch (err: any) {
			error.value = err?.message || "Не удалось загрузить категории";
			categories.value = [];
		} finally {
			isCategoriesLoading.value = false;
		}
	};

	return {
		categories,
		isCategoriesLoading,
		error,
		getAllCategories
	};
}


