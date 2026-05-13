import { setMetal, setSize, setStyle } from './transientState.js'

document.addEventListener("change", (event) => {
    if (event.target.name === "metal") {
        setMetal(parseInt(event.target.value))
    }

    if (event.target.name === "size") {
        setSize(parseInt(event.target.value))
    }

    if (event.target.name === "style") {
        setStyle(parseInt(event.target.value))
    }
})