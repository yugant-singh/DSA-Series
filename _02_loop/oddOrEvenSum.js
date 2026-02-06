const prompt = require("prompt-sync")();
let start = Number(prompt("enter start number"))
let end = Number(prompt("enter end number"))
let oddSum = 0
let evenSum = 0
if (start > end) {
    let c = start;
    start = end;
    end = c;

}

for (let i = start; i <= end; i++) {

    if (i % 2 === 0) {
        evenSum = i + evenSum
    } else {
        oddSum = oddSum + i
    }
}

console.log(evenSum)
console.log(oddSum)