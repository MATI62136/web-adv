var buton1 = document.getElementById ("btn1")
var buton2 = document.getElementById ("btn2")
var buton3 = document.getElementById ("btn3")

var circlee = document.getElementById ("circle")
var rectanglee = document.getElementById ("rectangle")
var triangle = document.getElementById ("triangle")

buton1.onclick = function (){
    circlee.style.display="block"
}
buton2.onclick = function (){
    rectanglee.style.display="block"
}
buton3.onclick = function (){
    triangle.style.display="block"
}