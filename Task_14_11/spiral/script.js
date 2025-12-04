var main = document.getElementById('main');
var main_box = document.createElement('div')
main.appendChild(main_box);
main.style.color = "white";
main.style.border = "2px solid black";
main.style.width = "400px";
main.style.height = "400px";
main.style.position ="absolute";
main.style.top = "200px";
main.style.left = "200px";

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
box.style.width = "20px";
box.style.height = "20px";
box.style.position = "absolute";
box.style.left = "0px";
box.style.top = "0px";


var id;
var ayush = 20 +"px";

btn.addEventListener("click", function () {
    clearInterval(id);

    id = setInterval(function () {

        if (box.offsetLeft < main.offsetWidth - box.offsetWidth && box.offsetTop == 0) {
            box.style.left = box.offsetLeft + 5 + "px";
        }
    
        else if (box.offsetLeft >= main.offsetWidth - box.offsetWidth && box.offsetTop < main.offsetHeight - box.offsetHeight) {
            box.style.top = box.offsetTop + 5 + "px";
        }

        else if (box.offsetTop >= main.offsetHeight - box.offsetHeight && box.offsetLeft > 0) {
            box.style.left = box.offsetLeft - 5 + "px";
        }

        else if (box.offsetLeft === 0 && box.offsetTop > 0) {
            box.style.top = box.offsetTop - 5 + "px";
            // ayush ++;
            if(box.offsetTop==20){
                // clearInterval(id);
                ayush ++;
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