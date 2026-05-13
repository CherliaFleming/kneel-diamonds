export const StyleOptions = async () => {
    const response = await fetch("http://localhost:8088/styles")
    const styles = await response.json()

    const stylesHTML = styles.map(style => {
        return `<div class="style-option">
            <input type="radio" name="style" value="${style.id}" />
            <label>${style.style} — $${style.price}</label>
        </div>`
    }).join("")

    return `
        <div id='style-options'>
            <h2>Style Options</h2>
            ${stylesHTML}
        </div>
    `
}