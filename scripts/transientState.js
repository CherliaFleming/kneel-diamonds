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