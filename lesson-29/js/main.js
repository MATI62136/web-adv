var emrat = ["Mati", "Siari", "Noari", "Aniki", "Usi"]

console.log(emrat[0])

console.log(emrat[2])

console.log(emrat[1])

//push e shton nje element ne fund te listes
emrat.push("Fatjon")
console.log(emrat)

// pop e hek elementin ne fund te listes
emrat.pop()
console.log(emrat)

// unshift e shton nje element ne fillim the listes
emrat.unshift("Loshi")
console.log(emrat)

//shift e hek elementin te pare te listes
emrat.shift()
console.log(emrat)

//emrat.length e tregon sa elemente jan ne nje list
console.log(emrat.length)

console.log(emrat.indexOf("Aniki"))

console.log(emrat.includes("Oriku"))
console.log(emrat.includes("Mati"))


var numra = [4, 12, 5, 1, 13, 94, 38, 4, 2, 33, 776]

console.log(numra)

console.log(numra.reverse())

console.log(numra.sort())

var list1 = [1,2,3,4,5]
var list2 = [6,7,8,9,0]
var rezultat = list1.concat(list2)
console.log(rezultat)
console.log(Math.floor(Math.random()*10))