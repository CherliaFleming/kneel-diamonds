export let customerOrder = {
    sizeId: 0,
    metalId: 0,
    styleId: 0
}

export const setSize = (id) => {
    customerOrder.sizeId = id
}

export const setMetal = (id) => {
    customerOrder.metalId = id
}

export const setStyle = (id) => {
    customerOrder.styleId = id
}

export const placeOrder = async () => {
    const postOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(customerOrder)
    }

    const response = await fetch("http://localhost:8088/orders", postOptions)

    const customEvent = new CustomEvent("orderSubmitted")
    document.dispatchEvent(customEvent)
}