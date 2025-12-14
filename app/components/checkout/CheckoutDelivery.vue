<template>
	<form class="delivery" @submit.prevent="deliverySubmitted">
		<span class="title large">Данные доставки</span>

		<div class="form-content">
			<Controller>
				<Input
					id="address"
					placeholder="Адрес"
					label="Адрес"
					v-model="deliveryModel.address.$model"
					:error="deliveryModel.address.$invalid && deliveryModel.address.$dirty"
					:message="errorMessage(deliveryModel.address.$errors)" />
			</Controller>

			<Controller>
				<Input
					id="city"
					placeholder="Город"
					label="Город"
					v-model="deliveryModel.city.$model"
					:error="deliveryModel.city.$invalid && deliveryModel.city.$dirty"
					:message="errorMessage(deliveryModel.city.$errors)" />
			</Controller>

			<Controller :half="true">
				<Input
					id="state"
					placeholder="Регион"
					label="Регион"
					v-model="deliveryModel.state.$model"
					:error="deliveryModel.state.$invalid && deliveryModel.state.$dirty"
					:message="errorMessage(deliveryModel.state.$errors)" />
			</Controller>

			<Controller :half="true">
				<Input
					id="zipcode"
					placeholder="Почтовый индекс"
					label="Почтовый индекс"
					maxlength="4"
					mask="####"
					v-model="deliveryModel.zipcode.$model"
					:error="deliveryModel.zipcode.$invalid && deliveryModel.zipcode.$dirty"
					:message="errorMessage(deliveryModel.zipcode.$errors)" />
			</Controller>
		</div>

		<Button type="submit" class="delivery-button" icon="home" model="standard">
			Подтвердить адрес
		</Button>
	</form>
</template>

<script setup lang="ts">
import useVuelidate, { type Validation } from '@vuelidate/core';
import { required, maxLength, numeric } from '@vuelidate/validators';

type Props = { checkoutDelivery: CheckoutDeliveryType }
const {checkoutDelivery} = defineProps<Props>();
const emit = defineEmits(["delivery-submit"]);

const deliveryState = reactive<CheckoutDeliveryType>({
	address: checkoutDelivery.address,
	city: checkoutDelivery.city,
	state: checkoutDelivery.state,
	zipcode: checkoutDelivery.zipcode
});

const deliveryRules = {
  address: { required },
	city: { required },
	state: { required },
	zipcode: { required, maxLength: maxLength(5), numeric }
};

const deliveryModel: Ref<Validation> = useVuelidate(deliveryRules, deliveryState);

const deliverySubmitted = async () => {
	const valid: boolean = await deliveryModel.value.$validate();

	if (valid) {
		emit("delivery-submit", { ...deliveryState });
	}
};

const errorMessage = (errors: any[]): string => {
	return errors.length > 0 ? errors[0].$message : null;
};
</script>

<style lang="scss" scoped>
.delivery {
	width: 100%;
	display: flex;
	flex-direction: column;

	background-color: $background-primary;
	border: 1px solid $divider;
	border-radius: $controller-radius;
	padding: $controller-padding;
	gap: $gap-desktop;

	.title {
		color: $text-primary;
	}

	.form-content {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: $controller-gap;
	}

	.delivery-button {
		width: 100%;
	}

	@include mediaQuery($breakpoint-mobile) {
		//
	}
}
</style>
