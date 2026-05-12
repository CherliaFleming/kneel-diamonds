export const SizeOptions = async () => {
    const response = await fetch("http://localhost:8088/sizes")
    const sizes = await response.json()

    let html = `
        <div id='size-options'>
            <h2>Size Options</h2>
    `
    
    for (const size of sizes) {
        html += `<div class="size-option">
            <input type="radio" name="size" value="${size.id}" />
            <label>${size.carets} carets — $${size.price}</label>
        </div>`
    }
    
    html += `
        </div>
    `

    return html
}