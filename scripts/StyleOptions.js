export const StyleOptions = async () => {
    const response = await fetch("http://localhost:8088/styles")
    const styles = await response.json()

    let html = `
        <div id='style-options'>
            <h2>Style Options</h2>
    `
    
    for (const style of styles) {
        html += `<div class="style-option">
            <input type="radio" name="style" value="${style.id}" />
            <label>${style.style} — $${style.price}</label>
        </div>`
    }
    
    html += `
        </div>
    `

    return html
}