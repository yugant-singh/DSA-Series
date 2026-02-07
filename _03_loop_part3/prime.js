const prompt = require("prompt-sync")()
let num = Number(prompt("enter the number"));

if(num<=1){
    console.log("Not Prime Number")
}
else{
    
let count = 0;
for(let i =2; i<=num/2; i++){
    if(num%i===0){
        count++
    }
}

if(count===0){
    console.log("Prime Numbr")
} else{
    console.log("Not Prime")
}
}