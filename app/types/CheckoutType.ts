export type CheckoutStateType = "delivery" | "payment";

export interface CheckoutDeliveryType {
	address: string | null;
	city: string | null;
	state: string | null;
	zipcode: string | null;
}

export interface CheckoutPaymentType {
	holderName: string | null;
	cardNumber: number | null;
	expiryDate: string | null;
	cvv: number | null;
}
