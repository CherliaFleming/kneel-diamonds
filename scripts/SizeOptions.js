export const SizeOptions = async () => {
    const response = await fetch("http://localhost:8088/sizes")
    const sizes = await response.json()

    const sizesHTML = sizes.map(size => {
        return `<div class="size-option">
            <input type="radio" name="size" value="${size.id}" />
            <label>${size.carets} carets — $${size.price}</label>
        </div>`
    }).join("")

    return `
        <div id='size-options'>
            <h2>Size Options</h2>
            ${sizesHTML}
        </div>
    `
}