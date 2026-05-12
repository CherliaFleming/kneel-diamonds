export const MetalOptions = async () => {
    const response = await fetch("http://localhost:8088/metals")
    const metals = await response.json()

    let html = `
        <div id='metal-options'>
            <h2>Metal Options</h2>
    `
    
    for (const metal of metals) {
        html += `<div class="metal-option">
            <input type="radio" name="metal" value="${metal.id}" />
            <label>${metal.metal} — $${metal.price}</label>
        </div>`
    }
    
    html += `
        </div>
    `
    
    return html
}