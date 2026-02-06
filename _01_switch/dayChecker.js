const prompt = require("prompt-sync")();
const str = prompt("Enter the string");
let vovelCount = 0
let consonentCount = 0
for (let i = 0; i < str.length; i++) {
    let ch = str.charAt(i);
    switch (ch) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            vovelCount++
            break;
            default: consonentCount++
    }
}
console.log(`Total vovel is : ${vovelCount} , Total consonent is ${consonentCount}`);
