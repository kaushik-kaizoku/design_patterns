interface PaymentProcessor {
  pay(amount: number): void;
}

class StripePayment {
  makePayment(amountInCents: number) {
    console.log(`💳 Processed $${amountInCents / 100} payment via Stripe`);
  }
}

class StripeAdapter implements PaymentProcessor {
  private stripe: StripePayment;

  constructor(stripe: StripePayment) {
    this.stripe = stripe;
  }

  pay(amount: number): void {
    const amountInCents = amount * 100;
    this.stripe.makePayment(amountInCents);
  }
}

// Class already compatible with PaymentProcessor
class PayPalPayment implements PaymentProcessor {
  pay(amount: number) {
    console.log(`🅿️ Processed $${amount} payment via PayPal`);
  }
}

export type { PaymentProcessor }
export { StripePayment, StripeAdapter, PayPalPayment }