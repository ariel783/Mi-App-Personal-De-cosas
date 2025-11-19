var Mv=["niña bonita 1.jpeg","niña bonita 2.jpeg","niña bonita 3.jpeg","niña bonita 4.jpeg"]
var Vn= 0
var Vt= document.getElementById("Nb1")
Vt.src=Mv[Vn]
setInterval(function(){
Vn=(Vn+1)%Mv.length;
Vt.src=Mv[Vn]
},1000) 

var e=["Gimnasta 1.jpeg", "Gimnasta 2.jpeg" ]
var l= 0
var a= document.getElementById("G1")
a.src=e[l]
setInterval(function(){
l=(l+1)%e.length;
a.src=e[l]
},1000) 

var s=["a.jpeg", "Actriz 2.jpeg","Actriz 3.jpeg" ]
var o= 0
var n= document.getElementById("A1")
n.src=s[o]
setInterval(function(){
o=(l+1)%s.length;
n.src=s[o]
},1000) 

