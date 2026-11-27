"use strict";
/*
chope les balise*/

var btnMenu = document.querySelector(".btn--menu")
var menu = document.querySelector(".menu")

/*ajouter les comporterment*/
/*on "ecoute" le bouton*/

btnMenu.addEventListener("click", toggleMenu);

/*on creer la fonction*/
/* on ajoute ou enleve la classe menu--open au menu*/

function toggleMenu(){
    menu.classList.toggle("menu--open")
}
