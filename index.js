character = document.querySelector(".user_character")
randomBtn = document.querySelector(".randomBtn")
selectBtn = document.querySelector(".selectBtn")

hideBtn = document.querySelector(".switch")
resetBtn = document.querySelector(".resetBtn")
incSize = document.querySelector(".increase")
decSize = document.querySelector(".decrease")

cards = document.querySelectorAll(".card")
userText = document.querySelector(".userChar")
selectText = document.querySelector(".selectChar")

const imgMap = new Map
let mapSet = "false"
if (mapSet == "false"){
    cards.forEach((card) => {
        imgMap.set(card.src, 1)
    })
}

randomBtn.addEventListener("click", () =>{
    let index = Math.floor(Math.random() * cards.length)
    let chosen = cards[index]
    character.src = chosen.src
    character.alt = chosen.alt
    character.style.display = "block"
    userText.textContent = chosen.alt
    userText.style.display = "flex"
})

let char = "false"
selectBtn.addEventListener("click", () =>{
    if (char == "false"){
        selectBtn.style.background = "#2196F3"
        char = "true"
    }

    else{
        selectBtn.style.background = "rgb(221, 217, 204)"
    }
})

resetBtn.addEventListener("click", () =>{
    cards.forEach((card) => {
        card.style.filter = "brightness(1)"
        imgMap.set(card.src, 1)
    })
    character.src = ""
    character.alt = ""
    character.style.display = "none"
    selectText.textContent = ""
    selectText.style.display = "none"
    userText.textContent = ""
    userText.style.display = "none"
})

incSize.addEventListener("click", () =>{
    cards.forEach((card) => {
        card.style.width = String(Number(card.width) + 10) + "px"
    })
})

decSize.addEventListener("click", () =>{
    cards.forEach((card) => {
        card.style.width = String(Number(card.width) - 10) + "px"
    })
})

cards.forEach((card) => {
    card.addEventListener("click", () => {
        if (char == "true"){
            character.src = card.src
            character.alt = card.alt
            character.style.display = "block"
            selectBtn.style.background = "rgb(221, 217, 204)"
            userText.textContent = card.alt
            userText.style.display = "flex"
            char = "false"
        }

        else{
            if (selectText.textContent == card.alt){
                 if (imgMap.get(card.src) == 1){
                    imgMap.set(card.src,.15)
                    card.style.filter = "brightness(.15)"
                }
                else{
                    imgMap.set(card.src,1)
                    card.style.filter = "brightness(1)"
                }
            }
           
            selectText.textContent = card.alt
            selectText.style.display = "flex"
        }
    })
})