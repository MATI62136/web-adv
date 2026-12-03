var butoni1 = document.getElementById ('btn1')
var butoni2 = document.getElementById ('btn2')
var butoni3 = document.getElementById ('btn3')
var butoni4 = document.getElementById ('btn4')
butoni1.onclick = function ()
{
    alert('You click')
}
butoni2.onmouseover = function ()
{
    alert('You hover')
}
butoni3.onmouseout = function ()
{
    alert('You out')
}
butoni4.onmousewheel = function ()
{
    alert('You wheel')
}