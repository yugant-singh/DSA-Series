const prompt = require("prompt-sync")();
console.log("Enter the + to perform sum")
console.log("Enter the - to perform subtraction")
console.log("Enter the * to perform product")
console.log("Enter the / to perform divison")
let operation = prompt("Enter the operator");
  let first = Number(prompt("Enter the first Number"))
        let second = Number(prompt("Enter the second Number"))
switch (operation) {
    case '+': {
        let result = first + second;
        console.log(`The Sum of two Number is ${result}`);

        break;
    }
    case '*': {
       
        let result = first * second;
        console.log(`The Product of two Number is ${result}`);

        break;
    }
    case '/': {
        
        let result = first / second;
        console.log(`The Division of two Number is ${result}`);

        break;
    }
    case '-': {
       
        let result = first - second;
        console.log(`The Subtraction of two Number is ${result}`);

        break;
    }

    default: console.log("You entered invalid operator");

}