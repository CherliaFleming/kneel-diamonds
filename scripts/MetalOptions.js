export const MetalOptions = async () => {
    const response = await fetch("http://localhost:8088/metals")
    const metals = await response.json()

    const metalsHTML = metals.map(metal => {
        return `<div class="metal-option">
            <input type="radio" name="metal" value="${metal.id}" />
            <label>${metal.metal} — $${metal.price}</label>
        </div>`
    }).join("")

    return `
        <div id='metal-options'>
            <h2>Metal Options</h2>
            ${metalsHTML}
        </div>
    `
}