// Write a JavaScript program to check two given numbers and return true if one of the number is 50 or 
// if their sum is 50.

let checkNum = (num1, num2) => {
    return num1 === 50 || num2 === 50 || (num1 + num2) === 50;
};

console.log(checkNum(25, 25))
console.log(checkNum(50, 20))
console.log(checkNum(55, 50))
console.log(checkNum(10, 25))