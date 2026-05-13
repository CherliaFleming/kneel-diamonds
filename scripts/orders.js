export const Orders = async () => {
    const fetchResponse = await fetch("http://localhost:8088/orders?_expand=metal&_expand=size&_expand=style")
    const orders = await fetchResponse.json()

    let ordersHTML = orders.map((order) => {
        if (!order.metal || !order.size || !order.style) return ""

        const orderPrice = order.metal.price + order.style.price + order.size.price

        return `<div class="custom-order">
            <p>Metal: ${order.metal.metal} — $${order.metal.price}</p>
            <p>Size: ${order.size.carets} carets — $${order.size.price}</p>
            <p>Style: ${order.style.style} — $${order.style.price}</p>
            <p>Total: $${orderPrice.toFixed(2)}</p>
        </div>`
    }).join("")

    return ordersHTML
}