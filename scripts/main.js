import { MetalOptions } from './MetalOptions.js'
import { StyleOptions } from './StyleOptions.js'
import { SizeOptions } from './SizeOptions.js'
import { PlaceOrder } from './placeOrder.js'
import { Orders } from './Orders.js'
import './eventListeners.js'

const container = document.querySelector('#container')

const render = async () => {
    const metalOptionsHTML = await MetalOptions()
    const sizeOptionsHTML = await SizeOptions()
    const styleOptionsHTML = await StyleOptions()
    const orderButtonHTML = PlaceOrder()
    const ordersHTML = await Orders()

    const composedHTML = `
        <h1>Kneel Diamonds</h1>

        <article class="choices">
            <section class="choices__metals options">
                ${metalOptionsHTML}
            </section>

            <section class="choices__sizes options">
                ${sizeOptionsHTML}
            </section>

            <section class="choices__styles options">
                ${styleOptionsHTML}
            </section>
        </article>

        <article class="order">
            ${orderButtonHTML}
        </article>

        <article class="customOrders">
            <h2>Custom Jewelry Orders</h2>
            ${ordersHTML}
        </article>
    `

    container.innerHTML = composedHTML
}

document.addEventListener("orderSubmitted", render)

render()

document.addEventListener("nameYouChose", event => {
    console.log("State of data has changed. Regenerating HTML...")
    render()
})