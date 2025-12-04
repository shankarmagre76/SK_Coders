var number = document.getElementById('number');
console.log(number);
var btn = document.getElementById('btn');
console.log(btn);
var result = document.getElementById('result'); 
var head = document.createElement('h2');
result.appendChild(head);
head.innerText="please enter a number to check prime or not";

btn.addEventListener('click',function(){
    checkprime();
});

function checkprime(){
    var s = number.value;
    console.log(s);
    var count=0;
    for(var i=1;i<=s;i++)
    {
        if(s%i==0){
            count++;
        }
    }
    console.log(count);
   if (s === "") {
        head.innerText = "Please enter a number";
        return;
    }
        if(count==2){
            console.log("Prime");
            // alert("prime");
            head.innerText="Prime";
        }
        else{
            console.log("not prime");
            // alert("not prime");
            head.innerText="not";
        }
};
