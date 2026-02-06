const prompt = require("prompt-sync")();

let num = Number(prompt("enter the umber"));

let count = ""
for(let i = 1; i<=num; i++){
    if(num%i===0){
        count = count+i+" "
    }
}
console.log(count.trim())