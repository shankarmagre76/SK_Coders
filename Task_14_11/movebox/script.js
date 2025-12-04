var box = document.getElementById('box');
var btn_box = document.getElementById('playbtn');
var btn = document.createElement('button');
btn_box.appendChild(btn);
btn.innerText = "play";

var btn_box1 = document.getElementById('pausebtn');
var btn1 = document.createElement('button');
btn_box1.appendChild(btn1);
btn1.innerText = "pause";

box.style.color = "white";
box.style.border = "2px solid black";
box.style.width = "200px";
box.style.height = "200px";
box.style.position = "absolute";
box.style.left = "0px";
box.style.top = "0px";

var id;

btn.addEventListener("click", function () {
    clearInterval(id);

    id = setInterval(function () {

        if (box.offsetLeft < window.innerWidth - box.offsetWidth && box.offsetTop == 0) {
            box.style.left = box.offsetLeft + 5 + "px";
        }
        
        else if (box.offsetLeft >= window.innerWidth - box.offsetWidth && box.offsetTop < window.innerHeight - box.offsetHeight) {
            box.style.top = box.offsetTop + 5 + "px";
        }

        else if (box.offsetTop >= window.innerHeight - box.offsetHeight && box.offsetLeft > 0) {
            box.style.left = box.offsetLeft - 5 + "px";
        }

        else if (box.offsetLeft === 0 && box.offsetTop > 0) {
            box.style.top = box.offsetTop - 5 + "px";
            if(box.offsetTop == 0){
                clearInterval(id);
            }
        }
        // else {
        //     box.style.top = box.offsetTop - 5 + "px";
        // }
        
    }, 10);
});

btn1.addEventListener("click", function () {
    clearInterval(id);
});
