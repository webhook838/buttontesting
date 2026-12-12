const button = document.getElementById("button1")
const text = document.createElement("h1")
const colors = ["201, Button hovered!", "GG! Button is hovered!"]
let currentCycle = 0
let enoughcount = 0


function createTextOnHover(action) {
  if (action === "hover") {
    const pick = colors[Math.floor(Math.random() * colors.length)]
    if (enoughcount != 1) {
      text.textContent = pick
      text.style.color = "red"
      button.style.backgroundColor = "gray"
    }
    else {
      text.textContent = "Enough. is. enough."
      setTimeout(() => {
        button.hidden = true
      }, 2000)
    }
    document.body.appendChild(text)

  }
  else if (action === "leave") {
    text.remove()

    button.style.backgroundColor = ""
    if (currentCycle >= 10) {
      button.textContent = "ENOUGH."
      enoughcount = 1
    }
    else {
      currentCycle = currentCycle + 1
    }
  }
}

button.addEventListener("mouseenter", () => createTextOnHover("hover"))
button.addEventListener("mouseleave", () => createTextOnHover("leave"))