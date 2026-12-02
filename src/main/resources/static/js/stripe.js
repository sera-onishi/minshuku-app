const stripe = Stripe('pk_test_51UYEOQHMXLPBzePJGUTimTsIbt4pGQX4Xmztql5tPOrw7RTL59KK0omxnjsygi2NyTJJ2IsDKmwpcBSo93bQB8xz007v6tODrJ');
const paymentButton = document.querySelector('#paymentButton');

paymentButton.addEventListener('click', () => {
 stripe.redirectToCheckout({
   sessionId: sessionId
 })
});