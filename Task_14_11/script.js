var light = document.getElementById('light');
var btn_box = document.getElementById('btn')
var btn = document.createElement('button');
btn_box.appendChild(btn);
btn.innerText="on";

light.style.color= "white";
light.style.backgroundColor="white";
light.style.borderRadius="100%";
light.style.border= " 2px solid black";
light.style.width="200px";
light.style.height="200px";

btn.style.width="100px";
btn.style.height="50px";
btn.style.fontSize="25px";
btn.style.borderRadius="12px";

btn.addEventListener('click', function(){
    if(light.style.backgroundColor==="white"){
        light.style.backgroundColor="yellow";
        btn.innerText="Off";
    }
    else{
        light.style.backgroundColor="white";
        btn.innerText="On";
    }
    // if(light.style.backgroundColor==="yellow"){
    //     light.style.backgroundColor="white";
    //     btn.innerText="on";
    // }

});