const prompt  = require("prompt-sync")()
const a= Number(prompt("Enter the a "));
const b= Number(prompt("Enter the b "));

let result = 1;
for(let i = 1; i<=b; i++){
    result = result*a;
}
console.log(result)