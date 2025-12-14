<template>
	<form class="payment" @submit.prevent="paymentSubmitted">
		<span class="title large">Платёжные данные</span>

		<div class="form-content">
			<Controller>
				<Input
					id="holderName"
					placeholder="Имя на карте"
					label="Имя на карте"
					v-model="paymentModel.holderName.$model"
					:error="paymentModel.holderName.$invalid && paymentModel.holderName.$dirty"
					:message="errorMessage(paymentModel.holderName.$errors)" />
			</Controller>

			<Controller>
				<Input
					id="cardNumber"
					placeholder="Номер карты"
					label="Номер карты"
					mask="####-####-####-####"
					v-model="paymentModel.cardNumber.$model"
					:error="paymentModel.cardNumber.$invalid && paymentModel.cardNumber.$dirty"
					:message="errorMessage(paymentModel.cardNumber.$errors)" />
			</Controller>

			<Controller :half="true">
				<Input
					id="expiryDate"
					placeholder="Срок действия"
					label="Срок действия"
					mask="##/##"
					maxlength="5"
					v-model="paymentModel.expiryDate.$model"
					:error="paymentModel.expiryDate.$invalid && paymentModel.expiryDate.$dirty"
					:message="errorMessage(paymentModel.expiryDate.$errors)" />
			</Controller>

			<Controller :half="true">
				<Input
					id="cvv"
					placeholder="CVV"
					label="CVV"
					maxlength="4"
					mask="####"
					v-model="paymentModel.cvv.$model"
					:error="paymentModel.cvv.$invalid && paymentModel.cvv.$dirty"
					:message="errorMessage(paymentModel.cvv.$errors)" />
			</Controller>
		</div>

		<Button type="submit" class="payment-button" icon="checkout" model="standard">
			Завершить оплату
		</Button>

		<Button model="link" @click="updateDeliveryClicked"> изменить адрес доставки </Button>
	</form>
</template>

<script setup lang="ts">
import useVuelidate, { type Validation } from '@vuelidate/core';
import { required, maxLength, numeric } from '@vuelidate/validators';

type Props = {
  checkoutPayment: CheckoutPaymentType
}
const {checkoutPayment} = defineProps<Props>();
const emit = defineEmits(["payment-submit", "update-delivery-click"]);

const paymentState = reactive<CheckoutPaymentType>({
	holderName: checkoutPayment.holderName,
	cardNumber: checkoutPayment.cardNumber,
	expiryDate: checkoutPayment.expiryDate,
	cvv: checkoutPayment.cvv
});

const paymentRules = {
	holderName: { required },
	cardNumber: { required, maxLength: maxLength(19) },
	expiryDate: { required, maxLength: maxLength(5) },
	cvv: { required, maxLength: maxLength(4), numeric }
};

const paymentModel: Ref<Validation> = useVuelidate(paymentRules, paymentState);

const paymentSubmitted = async () => {
	const valid: boolean = await paymentModel.value.$validate();

	if (valid) {
		emit("payment-submit", { ...paymentState });
	}
};

const errorMessage = (errors: any[]): string => {
	return errors.length > 0 ? errors[0].$message : null;
};

const updateDeliveryClicked = (event: Event) => {
	event.preventDefault();
	emit("update-delivery-click");
};
</script>

<style lang="scss" scoped>
.payment {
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

	.payment-button {
		width: 100%;
	}

	@include mediaQuery($breakpoint-mobile) {
		//
	}
}
</style>
