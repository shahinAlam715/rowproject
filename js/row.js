
let menu = document.querySelector(".navright ul");
let bar = document.querySelector(".menu-bar");
let cos = document.querySelector(".menu-cos");
console.log(cos);


function togglemenu(){
    if (menu.style.display === "block"){
        menu.style.display = "none"
        bar.style.display = "block"
        cos.style.display = "none"
    }else{
        menu.style.display = "block"
        cos.style.display = "block"
        bar.style.display = "none"
    }
}
