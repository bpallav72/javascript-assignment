// Write a JavaScript program to check from two given integers, whether one is positive and another 
// one is negative.

let checkNum = (num1, num2) => {
    return (num1 < 0 && num2 > 0) || (num1 > 0 && num2 < 0);
}

console.log(checkNum(2, -5))
console.log(checkNum(3, 8))
console.log(checkNum(12, -13))
console.log(checkNum(19, 13))
console.log(checkNum(-8, -5))
console.log(checkNum(-7, 6))