//for(var i=0; i<3; i++){
    //console.log("Hello")
//}
//var input = document.getElementById("input_id");
//var btn = document.getElementById("btn_id");
//var h1 = document.getElementById("h1_id");
//btn.onclick = function(){
    //h1.innerHTML = input.value;
//}

//var teksti = "The best school is ismail qemali"
//var rezultat = teksti.search("ismail qemali")
//document.getElementById("element1").innerHTML = rezultat

//var teksti = "The best school is ismail qemali"
//var rezultat = teksti.search(/ismail qemali/)
//document.getElementById("element1").innerHTML = rezultat

//var teksti = "The best school is ismail qemali"
//var rezultat = teksti.replace(/ismail qemali/, "harvard")
//document.getElementById("element1").innerHTML = rezultat

//var teksti = "Firmino"
//var regex = new RegExp("Fir")
//document.getElementById("element1").innerHTML = regex.test(teksti)

//var teksti = "roberto firmino is firmino"
//var regex = /firmino/g
//document.getElementById("element1").innerHTML = teksti.match(regex)

//var teksti = "my school is the best school in the world"
//var regex = [abc]/g
//document.getElementById("element1").innerHTML = teksti.match(regex)

//var teksti2 = "my school is the best school in the world"
//var regex = /[0-9]/g
//document.getElementById("element1").innerHTML = teksti2.match(regex)

var teksti2 = "my school is the best school in the world"
var regex = /(top|best|school)/g
document.getElementById("element1").innerHTML = teksti2.match(regex)