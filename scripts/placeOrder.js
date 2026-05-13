import { placeOrder } from './DataStore.js'

export const OrderButton = () => {
    return `<button id="order-button">Place Order</button>`
}

document.addEventListener("click", (event) => {
    if (event.target.id === "order-button") {
        placeOrder()
    }
})
