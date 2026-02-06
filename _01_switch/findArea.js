const prompt = require("prompt-sync")();
console.log("Enter 1 for find area of circle")
console.log("Enter 2 for find area of rectengle")
console.log("Enter 3 for find area of triangle")
const choice = Number(prompt("Enter the choice"));
switch(choice){
    case 1:{
        let pi= 3.14;let area = 0;
        let radius = Number(prompt("Enter radius"));
        area = pi*radius*radius;
        console.log(`The area of circle is ${area}`);
        break;
    }
    case 2:{
        let length = Number(prompt("Enter the length of rectengle"));
         let breadth = Number(prompt("Enter the breadth of rectengle"));
         let area = length*breadth;
          console.log(`The area of circle is ${area}`);
          break;
    }
    case 3:{
        let base = Number(prompt("Enter the base of traingle"))
        let height  = Number(prompt("Enter the height of traingle"));
        let area = (height*base)/2;
         console.log(`The area of circle is ${area}`);
         break;
    }
    default: console.log("You enter the invalid number");
    
}