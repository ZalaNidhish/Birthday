const Yesbtn = document.querySelector(".b1")
const Nobtn = document.querySelector(".b2")
const go = document.querySelector(".go")

const YesBox = document.querySelector(".ansBox1")
const NoBox = document.querySelector(".ansBox2")
const card = document.querySelector(".card")
const swich = document.querySelector(".switch")
const container = document.querySelector(".container")
const main = document.querySelector(".main")
const video = document.querySelector(".video")
const cake = document.querySelector(".cake")
const mssg = document.querySelector(".mssg")
const balloon = document.querySelector(".balloon")

let music = new Audio('/asssets/happybirthday.mp3')
let fuck = new Audio('/asssets/fuck.mp3')
let audio = new Audio('/asssets/10252.m4a')

let count = 1

Yesbtn.addEventListener('click', ()=>{
    YesBox.style.opacity = "1"
    YesBox.style.transform = "scale(1)"
    audio.play()
})

Nobtn.addEventListener('click', ()=>{
    audio.pause()
    fuck.play()
    NoBox.style.opacity = "1"
    NoBox.style.transform = "scale(1)"
})

go.addEventListener('click', ()=>{
  card.style.display = "none"  
  container.style.backgroundColor = "rgba(0, 0, 0, 1)"
  swich.style.display = "flex"
  container.removeChild(video)

})

swich.addEventListener('click', ()=>{
    if(count == 1){
        balloon.classList.add("balloonanime")
        main.classList.add("lights")
        swich.innerHTML = "Lets Get The Cake"
        count = 2
    }
    else if(count == 2){
        audio.pause()
        music.play()
        cake.style.transform = "scale(1)"
        swich.innerHTML = "I Have A Message For You"
        count = 3
    }
    else if(count == 3){
        music.pause()
        audio.play()
        swich.style.display = "none"
        mssg.style.display = "flex"
    }
})