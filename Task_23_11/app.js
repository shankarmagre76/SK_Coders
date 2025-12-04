// function demo(a,b,...c){
//     // var x=c;
//     // console.log(c
//     // );
//     console.log(c);
    
//     let sum = a+b;
//     c.forEach((v) => {
//         sum += v;
//     })
    
//     // return a*b;
//     return  sum;
// }
// console.log(demo(2,3,3,4,5,6));

const students = [
    { name: "Shankar", mark: 82, college: "CSMSS" },
    { name: "Arjun", mark: 95, college: "MIT" },
    { name: "Ayush", mark: 90, college: "CSMSS" },
    { name: "ShanK", mark: 82, college: "CSMSS" },
    { name: "Arj", mark: 95, college: "MIT" },
    { name: "yash", mark: 90, college: "CSMSS" }
];

function processResult(results, printResult) {
    for (let i = 0; i < results.length; i++) {
        console.log(`${results[i].name}, Mark: ${results[i].mark}`);
    }
    console.log(results);
    
    printResult(results);
}

function printResult(results) {
    console.log("Final Results:");
    results.forEach(student => {
        console.log(`${student.college} scored ${student.mark} : ${student.name}`);
    });
}
processResult(students, printResult);

