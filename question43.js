// Write a JavaScript program to check from three given numbers (non negative integers) 
// that two or all of them have the same rightmost digit.


function checkDigit(a, b, c) {
    let num1 = a % 10
    let num2 = b % 10
    let num3 = c % 10

    return num1 === num2 || num2 === num3 || num1 == num3
}

console.log(checkDigit(23, 33, 43)) // true 
console.log(checkDigit(17, 27, 39)) // true 
console.log(checkDigit(12, 34, 56)) // false
console.log(checkDigit(0, 10, 20))  // true