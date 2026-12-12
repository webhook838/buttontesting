const button = document.getElementById("button1")
const text = document.createElement("h1")

function createTextOnHover(action) {
  if (action === "hover") {
    text.textContent = "Hovered"
    document.body.appendChild(text)
  }
}

function removeTextOnMouseLeave() {
  text.remove()
}

button.addEventListener("mouseenter", () => createTextOnHover("hover"))
button.addEventListener("mouseleave", () => removeTextOnMouseLeave())