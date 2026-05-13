const mainImage = document.getElementById("mainImage")
const leftBtn = document.getElementById("left")
const rightBtn = document.getElementById("right")

const images = CONFIG.image

let index = 0
const maxIndex = images.length - 1

mainImage.src = images[index]

function left() {
    changeImage(true)
}

function right() {
    changeImage(false)
}

function changeImage(next) {

    if (next) {
        if (index + 1 > maxIndex) {
            index = 0
        } else {
            index += 1
        }
    } else {
        if (index - 1 < 0) {
            index = maxIndex
        } else {
            index -= 1
        }
    }

    mainImage.src = images[index]
}

leftBtn.addEventListener("click", left)
rightBtn.addEventListener("click", right)