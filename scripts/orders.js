export const Orders = async () => {
    const fetchResponse = await fetch("http://localhost:8088/orders")
    const orders = await fetchResponse.json()

    const metalsResponse = await fetch("http://localhost:8088/metals")
    const metals = await metalsResponse.json()

    const sizesResponse = await fetch("http://localhost:8088/sizes")
    const sizes = await sizesResponse.json()

    const stylesResponse = await fetch("http://localhost:8088/styles")
    const styles = await stylesResponse.json()

    let ordersHTML = orders.map((order) => {
        const metal = metals.find(m => m.id === order.metalId)
        const size = sizes.find(s => s.id === order.sizeId)
        const style = styles.find(st => st.id === order.styleId)

        if (!metal || !size || !style) return ""

        return `<div class="custom-order">
            <p>Metal: ${metal.metal} — $${metal.price}</p>
            <p>Size: ${size.carets} carets — $${size.price}</p>
            <p>Style: ${style.style} — $${style.price}</p>
        </div>`
    }).join("")

    return ordersHTML
}