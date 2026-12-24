// function printNames(){
//     document.write("Mati");
//     document.write("Denati");
//     setTimeout( function(){document.write("Naroni");},3000);
//     document.write("Loshi")
// }

// printNames()

var colors = ["red", "green", "blue", "yellow"]
var names = ["mati", "siari", "fatjoni", "noari"]

function ndryshoNgjyren(){
    document.querySelector('body').style.background=colors[Math.floor(Math.random()*colors.length)]
}


function ndryshoEmrin(){
    document.querySelector('p').innerHTML=names[Math.floor(Math.random()*colors.length)]
}

setInterval(ndryshoEmrin, 1000);
setInterval(ndryshoNgjyren, 1000);
