import type { ProductType, ProductAdditionalType } from "@/types/ProductType";
import { computed, onMounted } from "vue";

export function useCart() {
	const items = useLocalStorage<ProductType[]>("cart", []);

		onMounted(() => {
			try {
				const raw = window.localStorage.getItem("cart");
				if (!raw) return;

				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) {
					const normalized = parsed
						.filter((p) => p && typeof p === "object" && p.id)
						.map((p) => {
							const quantity = Number(p.quantity ?? 1);
							return {
								...p,
								quantity: Number.isFinite(quantity) && quantity > 0 ? Math.trunc(quantity) : 1
							} as ProductType;
						});
					items.value = normalized;
				}
			} catch {
				// ignore malformed storage
			}
		});

	const totalItems = computed<number>(() => {
		return items.value.reduce((accumulator, product) => accumulator + (product.quantity ?? 0), 0);
	});

	/**
	 * Сравнивает два массива additionals на идентичность
	 * Считает, что additionals одинаковы, если у них одинаковые id и quantity
	 */
	const areAdditionalsEqual = (a1: ProductAdditionalType[], a2: ProductAdditionalType[]): boolean => {
		if (a1.length !== a2.length) return false;
		
		// Создаем карту для быстрого сравнения
		const map1 = new Map<string, number>();
		const map2 = new Map<string, number>();
		
		a1.forEach(a => {
			if (a.quantity > 0) {
				map1.set(a.id, a.quantity);
			}
		});
		
		a2.forEach(a => {
			if (a.quantity > 0) {
				map2.set(a.id, a.quantity);
			}
		});
		
		if (map1.size !== map2.size) return false;
		
		for (const [id, quantity] of map1) {
			if (map2.get(id) !== quantity) return false;
		}
		
		return true;
	};

	/**
	 * Находит индекс товара с таким же id и additionals
	 */
	const findIndexByProduct = (product: ProductType): number => {
		return items.value.findIndex((p) => {
			if (p.id !== product.id) return false;
			// Сравниваем additionals только если они есть
			return areAdditionalsEqual(p.additionals || [], product.additionals || []);
		});
	};

	const addItem = (product: ProductType) => {
		// Create a deep copy to avoid mutating external state
		const productToAdd: ProductType = { 
			...product,
			additionals: product.additionals ? product.additionals.map(a => ({ ...a })) : []
		};
		
		const index = findIndexByProduct(productToAdd);

		if (index === -1) {
			// Товар с такими же опциями не найден, добавляем новый
			const quantity = productToAdd.quantity ?? 0;
			productToAdd.quantity = quantity > 0 ? quantity : 1;
			items.value = [...items.value, productToAdd];
			return;
		}

		// Товар с такими же опциями найден, увеличиваем количество
		const existing = items.value[index];
		const updated = {
			...existing,
			quantity: (existing?.quantity ?? 0) + (productToAdd.quantity ?? 1)
		};
		const clone = [...items.value];
		clone.splice(index, 1, updated as ProductType);
		items.value = clone;
	};

	const removeItem = (productId: string) => {
		items.value = items.value.filter((p) => p.id !== productId);
	};

	/**
	 * Удаляет товар по уникальному ключу (id + additionals)
	 */
	const removeItemByProduct = (product: ProductType) => {
		const index = findIndexByProduct(product);
		if (index !== -1) {
			const clone = [...items.value];
			clone.splice(index, 1);
			items.value = clone;
		}
	};

	/**
	 * Обновляет количество товара
	 */
	const updateItemQuantity = (product: ProductType, newQuantity: number) => {
		if (newQuantity <= 0) {
			removeItemByProduct(product);
			return;
		}
		
		const index = findIndexByProduct(product);
		if (index !== -1) {
			const clone = [...items.value];
			clone[index] = {
				...clone[index],
				quantity: newQuantity
			} as ProductType;
			items.value = clone;
		}
	};

	const clear = () => {
		items.value = [];
	};

	return {
		items,
		totalItems,
		addItem,
		removeItem,
		removeItemByProduct,
		updateItemQuantity,
		clear
	};
}


