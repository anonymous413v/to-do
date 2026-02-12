let inputvalue = document.querySelector(".inputvalue")
let addbtn = document.querySelector(".add")
let removebtn = document.querySelector(".remove")
let displayer = document.querySelector(".tobedisplayed")
let arrsave = [];
let i;

let saved = localStorage.getItem("tasks")

if (saved !== null) {
    arrsave = JSON.parse(saved)
}


//json

//htmlcont for brower connect
function htmlcont(){

    
    displayer.innerHTML = "" 
    for(i=0;i<arrsave.length; i++){
    displayer.innerHTML += `<li>Task ${i+1}: ${arrsave[i]}</li>`
    
}
displayer.style.fontSize ="50px" ;

}

htmlcont()


addbtn.addEventListener("click",function(){
    let value = inputvalue.value
    if(value == "") return;
    
    arrsave.push(value)
    localStorage.setItem("tasks",JSON.stringify(arrsave))
    htmlcont()

})



removebtn.addEventListener("click",function(){
    let value = inputvalue.value
    if(value == "") return;
  arrsave =   arrsave.filter(item => item !== value)
    localStorage.setItem("tasks",JSON.stringify(arrsave))
    htmlcont()
})