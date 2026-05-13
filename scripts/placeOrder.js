import { placeOrder } from './transientState.js'

export const PlaceOrder = () => {
    return `<button id="order-button">Place Order</button>`
}

document.addEventListener("click", (event) => {
    if (event.target.id === "order-button") {
        placeOrder()
    }
})