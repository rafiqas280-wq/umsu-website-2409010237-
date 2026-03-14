const navbar = document.querySelector("#navbar")
const darkToggle = document.querySelector("#dark-toggle")
const semuaAngka = document.querySelectorAll(".stat-angka")
const menuLinks = document.querySelectorAll("nav a")


/* DARK MODE */

darkToggle.addEventListener("click", () => {

document.body.classList.toggle("dark-mode")

})


/* NAVBAR SCROLL */

window.addEventListener("scroll", () => {

if (window.scrollY > 60) {

navbar.classList.add("navbar-scroll")

} else {

navbar.classList.remove("navbar-scroll")

}

})


/* SMOOTH SCROLL */

menuLinks.forEach(link => {

link.addEventListener("click", (e) => {

e.preventDefault()

const target = document.querySelector(link.getAttribute("href"))

target.scrollIntoView({
behavior: "smooth"
})

})

})


/* COUNTER ANIMATION */

const animasiCounter = (elemen, target) => {

let angkaSaatIni = 0

const kenaikan = Math.ceil(target / 80)

const timer = setInterval(() => {

angkaSaatIni += kenaikan

if (angkaSaatIni >= target) {

elemen.textContent = target.toLocaleString("id-ID")
clearInterval(timer)

} else {

elemen.textContent = angkaSaatIni.toLocaleString("id-ID")

}

}, 20)

}


const observer = new IntersectionObserver(

(entries) => {

entries.forEach((entry) => {

if (entry.isIntersecting) {

const elemen = entry.target
const target = parseInt(elemen.dataset.target)

animasiCounter(elemen, target)

observer.unobserve(elemen)

}

})

},

{ threshold: 0.5 }

)


semuaAngka.forEach((angka) => {
observer.observe(angka)
})
const sections = document.querySelectorAll("section")

window.addEventListener("scroll", () => {

let current = ""

sections.forEach(section => {

const sectionTop = section.offsetTop - 100

if (scrollY >= sectionTop) {
current = section.getAttribute("id")
}

})

menuLinks.forEach(link => {

link.classList.remove("active")

if(link.getAttribute("href") === "#" + current){
link.classList.add("active")
}

})

})
const revealElements = document.querySelectorAll(
".program-card, .news-card, .stat-box"
)

const revealObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry => {

if(entry.isIntersecting){
entry.target.classList.add("show")
}

})

},{threshold:0.2})

revealElements.forEach(el=>{
revealObserver.observe(el)
})