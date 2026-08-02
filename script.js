const words = [
"Software Engineer",
"AI Developer",
"Full Stack Developer",
"Python Programmer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect(){

const current = words[wordIndex];

if(!deleting){

typing.textContent = current.substring(0,charIndex++);

if(charIndex > current.length){
deleting = true;
setTimeout(typeEffect,1200);
return;
}

}else{

typing.textContent = current.substring(0,charIndex--);

if(charIndex < 0){
deleting = false;
wordIndex = (wordIndex+1)%words.length;
}
}

setTimeout(typeEffect,deleting?60:120);

}

typeEffect();

const sections=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

sections.forEach(section=>{

const top=section.getBoundingClientRect().top;

if(top<window.innerHeight-100){

section.classList.add("show");

}

});

});

window.dispatchEvent(new Event("scroll"));
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        themeButton.textContent="☀️";
    }else{
        themeButton.textContent="🌙";
    }

});
// Scroll Progress Bar

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width =
        progress + "%";

});
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});
// 3D Tilt Effect

const cards = document.querySelectorAll(
".project-card,.skill-card,.certificate-card,.education-card"
);

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;

const y = e.clientY - rect.top;

const rotateX = -(y - rect.height/2)/12;

const rotateY = (x - rect.width/2)/12;

card.style.transform =
`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform =
"perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";

});

});