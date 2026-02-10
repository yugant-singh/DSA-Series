const prompt = require("prompt-sync")()
const num = Number(prompt("Enter the number"))
let isPrime = true
if(num<=1){
    console.log("Not Prime")
} else if(num==2){
    console.log("Prime")
} else if(num%2==0){
    console.log("Not Prime")
} else{
    for(let i = 3; i<=Math.floor(Math.sqrt(num)); i+=2){
        if(num%i==0){
            isPrime = false
            break
        }
    }
    console.log(isPrime?"Prime":"Not Prime")
}