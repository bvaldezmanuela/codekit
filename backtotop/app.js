"use strict";

const BackToTop = document.querySelector(".backtotop");

if(BackToTop){
    console.log("salut")
    window.addEventListener("scroll", scrollListener)
}

function scrollListener(){
    const currentScroll = window.scrollY;

    if(currentScroll > 300){
        BackToTop.classList.add("backtotop--show")
    }

    else{
        BackToTop.classList.remove("backtotop--show")
    }
}