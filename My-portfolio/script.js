// =============================
// MOBILE MENU
// =============================


const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".navbar ul");


if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navMenu.classList.toggle("active");

    });

}





// =============================
// TYPING EFFECT
// =============================


const text = "Digital Marketing Executive";

let index = 0;


function typing(){

    const heading = document.querySelector(".hero h2");


    if(heading && index < text.length){

        heading.innerHTML += text.charAt(index);

        index++;

        setTimeout(typing,100);

    }

}


// Start typing

window.addEventListener("load",()=>{


    const heading = document.querySelector(".hero h2");


    if(heading){

        heading.innerHTML="";

        typing();

    }


});






// =============================
// SCROLL ANIMATION
// =============================


const cards = document.querySelectorAll(
".card, .service-card, .project-card"
);



window.addEventListener("scroll",()=>{


cards.forEach(card=>{


const position = card.getBoundingClientRect().top;


const screen = window.innerHeight;



if(position < screen - 100){


card.style.opacity="1";

card.style.transform="translateY(0)";


}



});



});






// Initial Card Style

cards.forEach(card=>{


card.style.opacity="0";

card.style.transform="translateY(50px)";

card.style.transition="0.6s";


});








// =============================
// NAVBAR BACKGROUND CHANGE
// =============================


window.addEventListener("scroll",()=>{


const header=document.querySelector("header");


if(window.scrollY > 50){


header.style.background="#020617";


}

else{


header.style.background="#020617cc";


}


});







// =============================
// CURRENT YEAR FOOTER
// =============================


const year = new Date().getFullYear();


const footer = document.querySelector("footer p");


if(footer){


footer.innerHTML =
`© ${year} Bhupendra Jaiswal | Digital Marketing Executive`;


}





// =============================
// SMOOTH BUTTON CLICK
// =============================


document.querySelectorAll("a[href^='#']")
.forEach(link=>{


link.addEventListener("click",function(e){


const target=document.querySelector(
this.getAttribute("href")
);


if(target){


e.preventDefault();


target.scrollIntoView({

behavior:"smooth"

});


}


});


});