const prompt = require("prompt-sync")();
let  num  = Number(prompt("Enter yhe number"))

let flag  = true;
for(let i=2; i<num; i++){
    if(num%i===0){
        flag = false;
        break;
    }
}

if(flag){
    console.log("Prime")
} else{
    console.log("Not Prime")
}