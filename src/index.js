let form1=document.getElementById("form")
let fetchname1=document.getElementById("fetchname")
let fetchage1=document.getElementById("fetchage")
let displayname1=document.getElementById("displayname")
let displayage1=document.getElementById("displayage")

form1.addEventListener("submit",function(e){
e.preventDefault();

let name1=fetchname1.value;
let age1=fetchage1.value;


displayname1.innerText=name1 +" "+ age1;
//displayname1.innerHTML=name1 +" <br>"+ age1;

form1.reset()
});
