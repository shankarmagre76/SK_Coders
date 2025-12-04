let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

// let a = 10;
// let a = 20;

// var b = 20;
// var b = 23;

btn.addEventListener("click",function(){
    let item = document.createElement("li");
    if(inp.value == ""){
        alert("enter task");
        return;
    }

    item.innerText = inp.value;
    console.log(item.innerText);
    
    let delbtn = document.createElement("button");
    item.appendChild(delbtn);
    delbtn.innerText = "delete";

    ul.append(item);
    console.log(inp.value);
})

ul.addEventListener("click",function(event){
    console.log("button clicked");
    let listitem = event.target.parentElement;
    console.log(listitem);
    listitem.remove();
    console.log("deleted");
})