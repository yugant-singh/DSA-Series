const prompt  = require("prompt-sync")()
let n = Number(prompt("Enter the number"));
 let original = n;
    let factSum = 0;
    while(n>0){
        let rem = n%10;
        let fact = 1;
        for(let i =1; i<=rem; i++){
            fact= fact*i
        }
        factSum = factSum+fact
        n = Math.floor(n/10)
    }
   console.log(typeof(original))
